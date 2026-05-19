"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validators";

export async function createContactMessage(formData: FormData) {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, errors: parsed.error.flatten().fieldErrors };
  }

  await prisma.contactMessage.create({ data: parsed.data });
  revalidatePath("/admin/messages");
  return { ok: true };
}
