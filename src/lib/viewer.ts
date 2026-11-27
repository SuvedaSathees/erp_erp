import { queryOptions } from "@tanstack/react-query";
import { useRouteContext } from "@tanstack/react-router";
import { getViewerFn } from "./authFns.server";
import type { Viewer } from "./modules";

// Who is signed in (null when nobody). Cached for a few minutes; a reload picks up access changes at once.
export const viewerQuery = queryOptions({
  queryKey: ["viewer"],
  queryFn: () => getViewerFn(),
  staleTime: 2 * 60_000,
});

/** The signed-in person, from the root route (same value on the server render and in the browser). */
export function useViewer(): Viewer | null {
  return useRouteContext({
    from: "__root__",
    select: (c) => (c as { viewer?: Viewer | null }).viewer ?? null,
  });
}

export const initials = (name: string) =>
  name
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("") || "?";
