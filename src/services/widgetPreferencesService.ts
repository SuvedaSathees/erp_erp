import {
  getWidgetPreferencesFn,
  updateWidgetPreferencesFn,
  WIDGETS_CURRENT_USER,
} from "@/lib/widgetPreferencesFns.server";
import type { WidgetPreferencesDoc, WidgetPreferencesPatch } from "@/widgets/types";

/* ===========================================================================
   Widget preferences — client service
   Unwraps the { success, data } | { success, error } envelope the server fns
   return, providing fallbacks with a strict timeout to ensure instant rendering
   on cloud deployments without skeleton lockups.
   =========================================================================== */

export const CURRENT_USER_ID = WIDGETS_CURRENT_USER;

const STORAGE_KEY = `magnertia_widget_prefs_${CURRENT_USER_ID}`;
let inMemoryPrefs: WidgetPreferencesDoc | null = null;

export const FALLBACK_PREFS: WidgetPreferencesDoc = {
  _id: `widget_preferences::${CURRENT_USER_ID}`,
  userId: CURRENT_USER_ID,
  role: "CEO",
  pages: {},
  favorites: [],
  recentlyUsed: [],
  templates: [],
  updatedAt: new Date().toISOString(),
};

const isBrowser = typeof window !== "undefined";

/**
 * Saves sent to the server that have not answered yet. While any are in
 * flight, a background read can return the layout from before the change, so
 * it must not overwrite the newer local copy.
 */
let pendingSaves = 0;

/**
 * Synchronously retrieve cached preferences from memory or localStorage.
 * Browser only: on the server this module is shared by every request, so a
 * cached copy there would hand one person's layout to the next.
 */
export function getCachedPreferencesSync(): WidgetPreferencesDoc {
  if (!isBrowser) return FALLBACK_PREFS;
  if (inMemoryPrefs) return inMemoryPrefs;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") {
        inMemoryPrefs = parsed;
        return parsed;
      }
    }
  } catch {
    // ignore JSON errors
  }
  return FALLBACK_PREFS;
}

function persistLocalPrefs(doc: WidgetPreferencesDoc) {
  if (!isBrowser) return;
  inMemoryPrefs = doc;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
  } catch {
    // ignore localStorage quota errors
  }
}

export async function fetchPreferences(): Promise<WidgetPreferencesDoc> {
  const cached = getCachedPreferencesSync();
  const hasLocal = cached !== FALLBACK_PREFS && Object.keys(cached.pages || {}).length > 0;

  const fetchPromise = (async () => {
    try {
      const res = await getWidgetPreferencesFn();
      if (res && typeof res === "object" && "success" in res && res.success && "data" in res && res.data) {
        const doc = res.data as WidgetPreferencesDoc;
        // A save still on its way would make this copy out of date.
        if (pendingSaves > 0) return getCachedPreferencesSync();
        persistLocalPrefs(doc);
        return doc;
      }
    } catch (err) {
      console.warn("fetchPreferences network sync notice:", err);
    }
    return getCachedPreferencesSync();
  })();

  if (hasLocal) {
    // If local preferences exist, return immediately without blocking UI
    fetchPromise.catch(() => {});
    return cached;
  }

  // Fast safety race so initial cold start never blocks user interaction
  const timeoutPromise = new Promise<WidgetPreferencesDoc>((resolve) =>
    setTimeout(() => resolve(cached), 150)
  );

  return await Promise.race([fetchPromise, timeoutPromise]);
}

/**
 * Save a change. The local copy updates at once (the screen already shows the
 * change); the server save is awaited so the reload that follows a save reads
 * the new layout, not the one before it.
 */
export async function savePreferences(
  patch: WidgetPreferencesPatch,
): Promise<WidgetPreferencesDoc> {
  const current = getCachedPreferencesSync();
  const next: WidgetPreferencesDoc = {
    ...current,
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  persistLocalPrefs(next);

  pendingSaves++;
  try {
    const res = await updateWidgetPreferencesFn({ data: patch });
    if (!res || typeof res !== "object" || !("success" in res) || !res.success) {
      console.warn("updateWidgetPreferencesFn notice:", res && "error" in res ? res.error : res);
    }
  } catch (err) {
    console.warn("Background updateWidgetPreferencesFn notice:", err);
  } finally {
    pendingSaves--;
  }

  return getCachedPreferencesSync();
}
