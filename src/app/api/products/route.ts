import type { NextRequest } from "next/server";
import { fail, handleRouteError, ok } from "@/lib/api/response";
import { requireRole } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { productSchema } from "@/lib/validators";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      take: 24,
      include: { media: true, category: true },
    });
    return ok(products);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireRole(["ADMIN", "SELLER"]);
    const parsed = productSchema.safeParse(await request.json());
    if (!parsed.success) {
      return fail("VALIDATION_ERROR", "Invalid product payload.", 422, parsed.error.flatten());
    }

    const product = await prisma.product.create({
      data: {
        ...parsed.data,
        sellerId: session.user.id,
        price: parsed.data.price,
      },
    });

    return ok(product, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
