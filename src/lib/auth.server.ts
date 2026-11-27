// Google sign-in (better-auth) and the ERP access list.
//
// Who can sign in:
//   • anyone on the ErpAccess list who is active, and
//   • anyone with a verified Google account on the company domain (AUTH_ALLOWED_DOMAIN, default magnertia.in).
//     They are added to the list on first sign-in with no modules until an admin gives them some.
// What they can open: admins everything; everyone else only the modules on their row.
//
// Settings (environment variables, never in code):
//   GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET — the Google OAuth client
//   BETTER_AUTH_SECRET                     — random string that signs the sign-in cookie
//   BETTER_AUTH_URL                        — public address, e.g. https://erp.magnertia.in
//   AUTH_ALLOWED_DOMAIN (optional)         — company email domain, default magnertia.in
//   ERP_ADMIN_EMAILS (optional)            — comma-separated emails that are always admins (lock-out safety net)
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { APIError } from "better-auth/api";
import { prisma } from "./prisma.server";
import { MODULE_KEYS, type Viewer } from "./modules";

const ALLOWED_DOMAIN = (process.env.AUTH_ALLOWED_DOMAIN ?? "magnertia.in").trim().toLowerCase().replace(/^@/, "");
const ENV_ADMINS = (process.env.ERP_ADMIN_EMAILS ?? "")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

export const allowedDomain = ALLOWED_DOMAIN;

/** Sign-in only works once the Google client and cookie secret are set. Until then everything stays locked. */
export function authStatus() {
  const google = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
  const secret = Boolean(process.env.BETTER_AUTH_SECRET) || process.env.NODE_ENV !== "production";
  return { ready: google && secret, google, secret };
}

// ─── Access list (small in-memory cache so every request doesn't hit the database) ──────────────

type AccessRow = Awaited<ReturnType<typeof prisma.erpAccess.findUnique>>;
const ACCESS_TTL_MS = 30_000;
const accessCache = new Map<string, { row: AccessRow; at: number }>();

export function forgetAccess(email?: string) {
  if (email) accessCache.delete(email.toLowerCase());
  else accessCache.clear();
}

async function accessRow(email: string): Promise<AccessRow> {
  const key = email.toLowerCase();
  const hit = accessCache.get(key);
  if (hit && Date.now() - hit.at < ACCESS_TTL_MS) return hit.row;
  const row = await prisma.erpAccess.findUnique({ where: { email: key } });
  accessCache.set(key, { row, at: Date.now() });
  return row;
}

const onCompanyDomain = (email: string) => email.toLowerCase().endsWith("@" + ALLOWED_DOMAIN);

/** Decide whether this Google account may sign in; adds company-domain and env-admin people to the list. */
async function admitOrReject(email: string, emailVerified: boolean, name?: string | null) {
  const key = email.trim().toLowerCase();
  const row = await accessRow(key);
  if (row) {
    if (!row.active) {
      throw new APIError("FORBIDDEN", { code: "ACCOUNT_DISABLED", message: "This account has been switched off by an admin." });
    }
    return;
  }
  const envAdmin = ENV_ADMINS.includes(key);
  if (envAdmin || (emailVerified && onCompanyDomain(key))) {
    await prisma.erpAccess.upsert({
      where: { email: key },
      create: { email: key, name: name ?? null, isAdmin: envAdmin, modules: [], addedBy: envAdmin ? "ERP_ADMIN_EMAILS" : "company domain" },
      update: {},
    });
    forgetAccess(key);
    return;
  }
  throw new APIError("FORBIDDEN", { code: "NOT_APPROVED", message: "This Google account hasn't been given access yet." });
}

// ─── better-auth ─────────────────────────────────────────────────────────────────────────────

function createAuth() {
  const extraOrigins = (process.env.AUTH_TRUSTED_ORIGINS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return betterAuth({
    appName: "Magnertia ERP",
    baseURL: process.env.BETTER_AUTH_URL || undefined,
    secret: process.env.BETTER_AUTH_SECRET || undefined,
    basePath: "/api/auth",
    trustedOrigins: [
      "https://erp.magnertia.in",
      "https://erperp-production.up.railway.app",
      "http://localhost:3000",
      "http://localhost:3100",
      ...extraOrigins,
    ],
    database: prismaAdapter(prisma, { provider: "postgresql" }),
    telemetry: { enabled: false },
    // Google is the only way in; no passwords are stored.
    emailAndPassword: { enabled: false },
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID ?? "",
        clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
        prompt: "select_account",
        overrideUserInfoOnSignIn: true,
      },
    },
    user: { modelName: "authUser" },
    session: {
      modelName: "authSession",
      expiresIn: 60 * 60 * 24 * 7, // signed in for a week…
      updateAge: 60 * 60 * 24, // …renewed daily while in use
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    account: { modelName: "authAccount", encryptOAuthTokens: true },
    verification: { modelName: "authVerification" },
    onAPIError: { errorURL: "/login" },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            await admitOrReject(user.email, Boolean(user.emailVerified), user.name);
          },
        },
      },
      session: {
        create: {
          before: async (session) => {
            const user = await prisma.authUser.findUnique({ where: { id: session.userId } });
            if (!user) return false;
            await admitOrReject(user.email, user.emailVerified, user.name);
            await prisma.erpAccess.update({
              where: { email: user.email.toLowerCase() },
              data: { lastLoginAt: new Date(), name: user.name || undefined },
            });
          },
        },
      },
    },
    plugins: [tanstackStartCookies()], // must stay last
  });
}

let instance: ReturnType<typeof createAuth> | null = null;
export function getAuth() {
  if (!instance) instance = createAuth();
  return instance;
}

// ─── Who is asking ──────────────────────────────────────────────────────────────────────────────

// `npm run dev` on a laptop without Google keys: act as a local admin so development isn't blocked.
// Never applies to the built server (NODE_ENV=production), so the live site always needs real sign-in.
const LOCAL_DEV_VIEWER: Viewer = {
  email: "developer@localhost",
  name: "Local developer",
  image: null,
  isAdmin: true,
  modules: [...MODULE_KEYS],
};

/** The signed-in, approved person behind these request headers, or null. */
export async function viewerFromHeaders(headers: Headers): Promise<Viewer | null> {
  if (!authStatus().ready) return process.env.NODE_ENV === "production" ? null : LOCAL_DEV_VIEWER;
  if (!(headers.get("cookie") ?? "").includes("better-auth")) return null;
  const session = await getAuth().api.getSession({ headers });
  if (!session) return null;
  const email = session.user.email.toLowerCase();
  const row = await accessRow(email);
  const envAdmin = ENV_ADMINS.includes(email);
  if (!envAdmin && (!row || !row.active)) return null;
  return {
    email,
    name: row?.name || session.user.name || email,
    image: session.user.image ?? null,
    isAdmin: envAdmin || Boolean(row?.isAdmin),
    modules: (row?.modules ?? []).filter((m) => MODULE_KEYS.includes(m)),
  };
}
