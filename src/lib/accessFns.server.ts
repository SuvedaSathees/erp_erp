import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { prisma } from "./prisma.server";
import { MODULE_KEYS } from "./modules";

// Users & Access (admins only). The request middleware already blocks non-admins from this file;
// every handler checks again so nothing depends on a single gate.

export type AccessEntry = {
  id: string;
  email: string;
  name: string | null;
  isAdmin: boolean;
  modules: string[];
  active: boolean;
  addedBy: string | null;
  lastLoginAt: string | null;
  createdAt: string;
};

async function requireAdmin() {
  const { viewerFromHeaders } = await import("./auth.server");
  const viewer = await viewerFromHeaders(getRequest().headers);
  if (!viewer?.isAdmin) throw new Error("Only admins can manage users and access.");
  return viewer;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const shape = (r: {
  id: string;
  email: string;
  name: string | null;
  isAdmin: boolean;
  modules: string[];
  active: boolean;
  addedBy: string | null;
  lastLoginAt: Date | null;
  createdAt: Date;
}): AccessEntry => ({
  ...r,
  modules: r.modules.filter((m) => MODULE_KEYS.includes(m)),
  lastLoginAt: r.lastLoginAt?.toISOString() ?? null,
  createdAt: r.createdAt.toISOString(),
});

export const listAccessFn = createServerFn({ method: "GET" }).handler(async (): Promise<AccessEntry[]> => {
  await requireAdmin();
  const rows = await prisma.erpAccess.findMany({ orderBy: [{ isAdmin: "desc" }, { email: "asc" }] });
  return rows.map(shape);
});

export const saveAccessFn = createServerFn({ method: "POST" })
  .validator((d: { email: string; name?: string | null; isAdmin: boolean; modules: string[]; active: boolean }) => d)
  .handler(async ({ data }): Promise<AccessEntry> => {
    const admin = await requireAdmin();
    const email = data.email.trim().toLowerCase();
    if (!EMAIL.test(email)) throw new Error("Enter a valid email address.");
    const modules = [...new Set(data.modules)].filter((m) => MODULE_KEYS.includes(m));
    if (email === admin.email && (!data.isAdmin || !data.active)) {
      throw new Error("You can't remove your own admin access. Ask another admin to do it.");
    }
    const name = data.name?.trim() || null;
    const row = await prisma.erpAccess.upsert({
      where: { email },
      create: { email, name, isAdmin: data.isAdmin, modules, active: data.active, addedBy: admin.email },
      update: { name: name ?? undefined, isAdmin: data.isAdmin, modules, active: data.active },
    });
    const { forgetAccess } = await import("./auth.server");
    forgetAccess(email);
    if (!data.active) await signOutEverywhere(email);
    return shape(row);
  });

export const removeAccessFn = createServerFn({ method: "POST" })
  .validator((email: string) => email)
  .handler(async ({ data }): Promise<{ removed: boolean }> => {
    const admin = await requireAdmin();
    const email = data.trim().toLowerCase();
    if (email === admin.email) throw new Error("You can't remove yourself.");
    await signOutEverywhere(email);
    const res = await prisma.erpAccess.deleteMany({ where: { email } });
    const { forgetAccess } = await import("./auth.server");
    forgetAccess(email);
    return { removed: res.count > 0 };
  });

/** End all of a person's sessions (their next click sends them to the sign-in page). */
async function signOutEverywhere(email: string) {
  const user = await prisma.authUser.findUnique({ where: { email }, select: { id: true } });
  if (user) await prisma.authSession.deleteMany({ where: { userId: user.id } });
}
