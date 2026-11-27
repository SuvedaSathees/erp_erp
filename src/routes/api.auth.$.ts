import { createFileRoute } from "@tanstack/react-router";

// Google sign-in endpoints (/api/auth/sign-in/social, /api/auth/callback/google, /api/auth/sign-out, …).
// better-auth is loaded inside the handler so it stays on the server.
async function handle({ request }: { request: Request }) {
  const { getAuth, authStatus } = await import("@/lib/auth.server");
  if (!authStatus().ready) {
    return Response.json({ message: "Google sign-in isn't set up on the server yet." }, { status: 503 });
  }
  return getAuth().handler(request);
}

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: handle,
      POST: handle,
    },
  },
});
