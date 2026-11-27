import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import type { Viewer } from "./modules";

// Open to everyone (the sign-in page needs it): says who is signed in, if anyone.
// auth.server is imported inside the handler so better-auth never reaches the browser bundle.
export const getViewerFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ viewer: Viewer | null; ready: boolean; domain: string }> => {
    const { viewerFromHeaders, authStatus, allowedDomain } = await import("./auth.server");
    const viewer = await viewerFromHeaders(getRequest().headers);
    return { viewer, ready: authStatus().ready, domain: allowedDomain };
  },
);
