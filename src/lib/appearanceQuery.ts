import { queryOptions } from "@tanstack/react-query";
import { getAppearanceFn } from "./appearanceFns.server";

/** The company-wide appearance. Cached for a few minutes; saving it updates the cache at once. */
export const appearanceQuery = queryOptions({
  queryKey: ["appearance"],
  queryFn: () => getAppearanceFn(),
  staleTime: 5 * 60_000,
});
