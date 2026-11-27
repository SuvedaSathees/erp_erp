import { createAuthClient } from "better-auth/react";

// Browser side of Google sign-in. Talks to /api/auth on the same site.
export const authClient = createAuthClient({ basePath: "/api/auth" });

/** Only same-site paths are allowed as the page to return to after sign-in. */
export function safeNext(next: unknown): string {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/login")
    ? next
    : "/";
}

export async function signInWithGoogle(next: string) {
  await authClient.signIn.social({
    provider: "google",
    callbackURL: safeNext(next),
    errorCallbackURL: "/login",
  });
}

export async function signOut() {
  try {
    await authClient.signOut();
  } finally {
    window.location.href = "/login";
  }
}
