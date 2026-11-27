import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/erp/Logo";
import { Button } from "@/components/ui/button";
import { safeNext, signInWithGoogle } from "@/lib/authClient";
import { homeFor } from "@/lib/modules";
import { viewerQuery } from "@/lib/viewer";

type LoginSearch = { next?: string; error?: string };

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>): LoginSearch => ({
    next: typeof s.next === "string" ? s.next : undefined,
    error: typeof s.error === "string" ? s.error : undefined,
  }),
  head: () => ({ meta: [{ title: "Sign in · Magnertia ERP" }] }),
  component: LoginPage,
});

function errorText(code: string | undefined, domain: string) {
  if (!code) return null;
  switch (code) {
    case "NOT_APPROVED":
      return `This Google account hasn't been given access. Sign in with your @${domain} account, or ask an admin to add your email.`;
    case "ACCOUNT_DISABLED":
      return "Your access has been switched off. Please contact an admin.";
    case "access_denied":
      return "Sign-in was cancelled.";
    default:
      return "Sign-in didn't complete. Please try again.";
  }
}

function GoogleMark() {
  // Google's own "G" mark, as their sign-in branding asks for.
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function LoginPage() {
  const { next, error } = Route.useSearch();
  const navigate = useNavigate();
  const { data, isLoading } = useQuery(viewerQuery);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const domain = data?.domain ?? "magnertia.in";
  const ready = data?.ready ?? true;

  // Already signed in: go straight on.
  useEffect(() => {
    if (data?.viewer) void navigate({ href: next ? safeNext(next) : homeFor(data.viewer), replace: true });
  }, [data?.viewer, next, navigate]);

  const start = async () => {
    setBusy(true);
    setFailed(null);
    try {
      await signInWithGoogle(next ?? "/");
    } catch {
      setFailed("Couldn't reach Google sign-in. Check your connection and try again.");
      setBusy(false);
    }
  };

  const message = failed ?? errorText(error, domain);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-[400px]">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
          <div className="flex flex-col items-center text-center">
            <Logo className="h-14 w-14" />
            <h1 className="mt-4 text-xl font-semibold text-foreground">Magnertia ERP</h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in with your work Google account</p>
          </div>

          {message && (
            <div role="alert" className="mt-6 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive">
              {message}
            </div>
          )}

          {!ready ? (
            <div className="mt-6 rounded-lg border border-warning/40 bg-warning/10 px-3 py-2.5 text-sm text-foreground">
              Google sign-in isn't switched on yet. An admin needs to add the Google sign-in keys on the server.
            </div>
          ) : (
            <Button
              type="button"
              variant="outline"
              className="mt-6 h-11 w-full gap-3 text-[15px] font-medium"
              onClick={start}
              disabled={busy || isLoading || Boolean(data?.viewer)}
            >
              {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleMark />}
              {busy ? "Opening Google…" : "Continue with Google"}
            </Button>
          )}

          <div className="mt-6 flex items-start gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              Anyone with an @{domain} account can sign in. Other emails need to be added by an admin. You'll see the
              modules your admin has given you.
            </span>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">© Magnertia Private Limited</p>
      </div>
    </div>
  );
}
