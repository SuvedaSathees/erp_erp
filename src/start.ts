import { createStart, createMiddleware, createCsrfMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import { canOpenPath, homeFor, ruleForPath } from "./lib/modules";
import { SERVER_FN_ACCESS } from "./lib/serverFnAccess.gen";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

const redirectTo = (location: string) =>
  new Response(null, { status: 302, headers: { location, "cache-control": "no-store" } });

// Pages: sign-in and department access for every direct visit (in-app navigation is checked in __root).
const pageAccessMiddleware = createMiddleware().server(async ({ next, request, pathname, handlerType }) => {
  if (handlerType !== "router") return next(); // data calls are checked per function below
  const host = new URL(request.url).hostname;
  // Railway's deploy health check: a plain "ok", no data and no sign-in.
  if (host === "healthcheck.railway.app") return new Response("ok", { headers: { "cache-control": "no-store" } });
  // Google sign-in only works on the address it is registered for, so send the railway.app address there.
  const canonical = process.env.BETTER_AUTH_URL ? new URL(process.env.BETTER_AUTH_URL) : null;
  if (canonical && host.endsWith(".up.railway.app") && host !== canonical.hostname) {
    const url = new URL(request.url);
    return new Response(null, { status: 301, headers: { location: canonical.origin + url.pathname + url.search } });
  }
  // The Google sign-in endpoints and plain files (icons, robots.txt) need no sign-in.
  if (pathname.startsWith("/api/auth/") || /\.[a-z0-9]{2,5}$/i.test(pathname)) return next();
  if (ruleForPath(pathname).kind === "public") return next();
  const { viewerFromHeaders } = await import("./lib/auth.server");
  const viewer = await viewerFromHeaders(request.headers);
  const url = new URL(request.url);
  if (!viewer) return redirectTo(`/login?next=${encodeURIComponent(url.pathname + url.search)}`);
  if (!canOpenPath(viewer, pathname)) {
    // The site address itself opens the finance dashboard; people without finance go to their Home.
    if (url.pathname === "/") return redirectTo(homeFor(viewer));
    return redirectTo(`/no-access?from=${encodeURIComponent(url.pathname)}`);
  }
  return next();
});

// Data: every server function call needs a signed-in, approved person; files that belong to one
// department (see serverFnAccess.gen.ts) also need that module, and access management needs an admin.
const dataAccessMiddleware = createMiddleware({ type: "function" }).server(async ({ next, serverFnMeta }) => {
  const file = (serverFnMeta?.filename ?? "").split(/[\\/]/).pop() ?? "";
  const need = SERVER_FN_ACCESS[file];
  if (need === "public") return next();
  const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
  const { viewerFromHeaders } = await import("./lib/auth.server");
  const viewer = await viewerFromHeaders(getRequest().headers);
  const refuse = (status: 401 | 403, message: string) => {
    setResponseStatus(status);
    throw new Error(message);
  };
  if (!viewer) refuse(401, "Please sign in again.");
  else if (need === "admin" && !viewer.isAdmin) refuse(403, "Only admins can do this.");
  else if (need && need !== "admin" && !viewer.isAdmin && !viewer.modules.includes(need)) {
    refuse(403, "You don't have access to this module.");
  }
  const { actorStore } = await import("./lib/actor.server");
  return actorStore.run(viewer, () => next());
});

export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware, errorMiddleware, pageAccessMiddleware],
  functionMiddleware: [dataAccessMiddleware],
}));
