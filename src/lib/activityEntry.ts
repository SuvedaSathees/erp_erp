/** One line of a page's "Activity History" list (stored with usePersistentState under "activityHistory"). */
export type ActivityEntry = { id: string; at: string; date: string; time: string; user: string; action: string; status: string };

/** Build an Activity History line stamped with the current date and time, e.g. "06 Dec 2026" · "14:05". */
export function makeActivityEntry(user: string | undefined, action: string, status: string): ActivityEntry {
  const now = new Date();
  return {
    id: `a-${now.getTime()}`,
    at: now.toISOString(), // exact time, used to sort the admin Activity Log
    date: `${String(now.getDate()).padStart(2, "0")} ${now.toLocaleString("en-GB", { month: "short" })} ${now.getFullYear()}`,
    time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    user: user?.trim() || "Unknown user",
    action,
    status,
  };
}
