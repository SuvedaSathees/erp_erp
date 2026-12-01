import { createServerFn } from "@tanstack/react-start";

/**
 * Names of active vendors in the vendor master (the Vendor table that Accounts Payable keeps), for
 * vendor / supplier dropdowns. Names only, so procurement pages never see finance amounts.
 */
export const listVendorNamesFn = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const { prisma } = await import("./prisma.server");
    const rows = await prisma.vendor.findMany({
      where: { status: "Active" },
      select: { name: true },
      orderBy: { name: "asc" },
    });
    return { success: true as const, data: rows.map((r) => r.name) };
  } catch (err) {
    return { success: false as const, error: (err as Error).message };
  }
});
