"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { blogSchema } from "@/lib/validators";

export async function saveBlogDraft(input: unknown) {
  const session = await requireRole(["ADMIN"]);
  const parsed = blogSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, errors: parsed.error.flatten().fieldErrors };
  }

  const blog = await prisma.blog.upsert({
    where: { slug: parsed.data.slug },
    update: parsed.data,
    create: {
      ...parsed.data,
      authorId: session.user.id,
    },
  });

  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  return { ok: true, id: blog.id };
}
