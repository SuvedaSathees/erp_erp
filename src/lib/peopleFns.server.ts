import { createServerFn } from "@tanstack/react-start";

/** Names of everyone on Users & Access, for "owner", "assigned to" and "reviewer" dropdowns. */
export const listTeamMembersFn = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const { teamMemberNames } = await import("./people.server");
    return { success: true as const, data: await teamMemberNames() };
  } catch (err) {
    return { success: false as const, error: (err as Error).message };
  }
});
