"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export async function updateSetting(key: string, value: unknown, group = "general") {
  await requireRole(["ADMIN"]);
  await prisma.settings.upsert({
    where: { key },
    create: { key, value: value as object, group },
    update: { value: value as object, group },
  });
  revalidatePath("/admin/settings");
  return { ok: true };
}
