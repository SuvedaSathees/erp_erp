import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  redirect,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { PageActionsHost } from "@/components/erp/PageActionsHost";
import { installSmoothTabScroll } from "@/lib/smoothTabScroll";
import { AssistantPanel } from "@/components/erp/AssistantPanel";
import { AgentPanel } from "@/components/erp/AgentPanel";
import { WidgetManager } from "@/widgets/components/WidgetCustomizer";
import { GlobalFiltersProvider } from "@/hooks/useGlobalFilters";
import { FavoritesProvider } from "@/hooks/useFavorites";
import { canOpenPath, homeFor, ruleForPath, type Viewer } from "@/lib/modules";
import { viewerQuery } from "@/lib/viewer";
import { DEFAULT_APPEARANCE, appearanceCss, appearanceFontHref, type Appearance } from "@/lib/appearance";
import { appearanceQuery } from "@/lib/appearanceQuery";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-xl text-center space-y-3">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back to the dashboard.
        </p>
        {error && (
          <div className="text-left bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg text-xs font-mono max-h-60 overflow-auto">
            <div className="font-bold mb-1">{error.name}: {error.message}</div>
            <pre className="text-[10px] text-rose-600 whitespace-pre-wrap">{error.stack}</pre>
          </div>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 cursor-pointer"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Sign-in and department access for in-app navigation (the server checks direct visits and data requests).
  beforeLoad: async ({ context, location }) => {
    const appearance = await context.queryClient.fetchQuery(appearanceQuery).catch(() => DEFAULT_APPEARANCE);
    if (ruleForPath(location.pathname).kind === "public") return { viewer: null as Viewer | null, appearance };
    const { viewer } = await context.queryClient.ensureQueryData(viewerQuery);
    if (!viewer) throw redirect({ href: `/login?next=${encodeURIComponent(location.href)}` });
    if (!canOpenPath(viewer, location.pathname)) {
      if (location.pathname === "/") throw redirect({ href: homeFor(viewer) });
      throw redirect({ href: `/no-access?from=${encodeURIComponent(location.pathname)}` });
    }
    return { viewer: viewer as Viewer | null, appearance };
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Magnertia ERP Suite" },
      {
        name: "description",
        content:
          "Magnertia ERP — the operating platform for EV charging operations, finance, assets and stations.",
      },
      { name: "author", content: "Magnertia" },
      { property: "og:title", content: "Magnertia ERP Suite" },
      {
        property: "og:description",
        content:
          "Enterprise ERP for EV charging infrastructure — finance, assets, stations, revenue.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "theme-color", content: "#06101E" },
    ],
    links: [
      {
        rel: "icon",
        href: "/favicon.ico",
        sizes: "any",
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
      { rel: "apple-touch-icon", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  // The admin's company-wide look (Settings → Appearance), in the server-rendered head so it never flashes.
  const appearance = useRouterState({
    select: (s) => (s.matches[0]?.context as { appearance?: Appearance } | undefined)?.appearance ?? DEFAULT_APPEARANCE,
  });
  const css = appearanceCss(appearance);
  const fontHref = appearanceFontHref(appearance);
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {fontHref && <link rel="stylesheet" href={fontHref} />}
        {css && <style id="erp-appearance" dangerouslySetInnerHTML={{ __html: css }} />}
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Mouse wheel over a tab bar slides it smoothly (one listener for every tab bar).
  useEffect(() => installSmoothTabScroll(), []);
  // The sign-in page gets a bare shell: nothing on it may load ERP data before sign-in.
  if (ruleForPath(pathname).kind === "public") {
    return (
      <QueryClientProvider client={queryClient}>
        <Outlet />
        <Toaster />
      </QueryClientProvider>
    );
  }
  return (
    <QueryClientProvider client={queryClient}>
      <GlobalFiltersProvider>
        <FavoritesProvider>
          <WidgetManager>
            <Outlet />
            <Toaster />
            <PageActionsHost />
            <AssistantPanel />
            <AgentPanel />
          </WidgetManager>
        </FavoritesProvider>
      </GlobalFiltersProvider>
    </QueryClientProvider>
  );
}
