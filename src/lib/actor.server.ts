import { AsyncLocalStorage } from "node:async_hooks";
import type { Viewer } from "./modules";

// Who is making the current server call. The data-access middleware in start.ts sets it for every
// server function, so audit trails and "created by" fields record the real person.
export const actorStore = new AsyncLocalStorage<Viewer | null>();

/** Name to record for the person behind the current server call ("System" when nobody is signed in). */
export function currentUserName(): string {
  const viewer = actorStore.getStore();
  return viewer?.name?.trim() || viewer?.email || "System";
}

/** Stable id for per-person settings (the sign-in email), or "shared" when nobody is signed in. */
export function currentUserId(): string {
  return actorStore.getStore()?.email || "shared";
}
