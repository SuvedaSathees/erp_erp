import { createServerFn } from "@tanstack/react-start";
import { prisma } from "./prisma.server";
import { DEFAULT_APPEARANCE, cleanAppearance, type Appearance } from "./appearance";

// The company-wide appearance lives in one DevelopmentRecord row (like the page datasets), so no
// migration is needed. Reading is open to everyone (the sign-in page uses the same look); saving is
// admins only, checked here because this file is "public" in the access map.

const CODE = "settings:appearance";

export const getAppearanceFn = createServerFn({ method: "GET" }).handler(async (): Promise<Appearance> => {
  try {
    const row = await prisma.developmentRecord.findUnique({ where: { recordCode: CODE }, select: { formData: true } });
    return row ? cleanAppearance(row.formData) : DEFAULT_APPEARANCE;
  } catch (e) {
    console.error("[appearance] read failed", (e as Error).message);
    return DEFAULT_APPEARANCE;
  }
});

export const saveAppearanceFn = createServerFn({ method: "POST" })
  .validator((d: Appearance) => d)
  .handler(async ({ data }): Promise<{ ok: true; appearance: Appearance } | { ok: false; error: string }> => {
    const { getRequest } = await import("@tanstack/react-start/server");
    const { viewerFromHeaders } = await import("./auth.server");
    const viewer = await viewerFromHeaders(getRequest().headers);
    if (!viewer?.isAdmin) return { ok: false, error: "Only admins can change the appearance." };
    const appearance = cleanAppearance(data);
    const formData = appearance as unknown as object;
    await prisma.developmentRecord.upsert({
      where: { recordCode: CODE },
      update: { formData, ownerName: viewer.name || viewer.email },
      create: { moduleType: CODE, recordCode: CODE, formCode: CODE, projectName: "Appearance", ownerName: viewer.name || viewer.email, workflowStatus: "Active", formData },
    });
    await prisma.auditLog.create({
      data: {
        action: "Appearance changed",
        module: "settings",
        entity: "Appearance",
        description: "Company-wide colours and text styles updated in Settings → Appearance.",
        performedBy: viewer.name || viewer.email,
        newValue: JSON.stringify(appearance),
      },
    });
    return { ok: true, appearance };
  });
