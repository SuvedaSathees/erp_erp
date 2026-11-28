import { prisma } from "./prisma.server";

/** Names of everyone who can sign in (Users & Access), for "assign to" and "reviewer" pick-lists. */
export async function teamMemberNames(): Promise<string[]> {
  const rows = await prisma.erpAccess.findMany({
    where: { active: true },
    select: { name: true, email: true },
    orderBy: [{ name: "asc" }, { email: "asc" }],
  });
  return [...new Set(rows.map((r) => r.name?.trim() || r.email))];
}

/** A module's dropdown lists with the people lists filled from Users & Access instead of fixed names. */
export async function withPeople<T extends object>(lookups: T, peopleKeys: (keyof T)[]): Promise<T> {
  if (!peopleKeys.length) return lookups;
  const people = await teamMemberNames();
  return { ...lookups, ...Object.fromEntries(peopleKeys.map((k) => [k, people])) };
}
