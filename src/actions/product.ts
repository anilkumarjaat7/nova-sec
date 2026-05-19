"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { productSchema } from "@/lib/validators";

export async function createProduct(input: unknown) {
  const session = await requireRole(["ADMIN", "SELLER"]);
  const parsed = productSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, errors: parsed.error.flatten().fieldErrors };
  }

  const product = await prisma.product.create({
    data: {
      ...parsed.data,
      sellerId: session.user.id,
      price: parsed.data.price,
    },
  });

  revalidatePath("/products");
  revalidatePath("/seller");
  return { ok: true, id: product.id };
}
