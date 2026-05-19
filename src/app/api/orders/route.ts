import { handleRouteError, ok } from "@/lib/api/response";
import { requireRole } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await requireRole(["ADMIN", "EMPLOYEE", "SELLER"]);
    const where =
      session.role === "SELLER"
        ? { items: { some: { sellerId: session.user.id } } }
        : undefined;

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 50,
      include: { items: true },
    });

    return ok(orders);
  } catch (error) {
    return handleRouteError(error);
  }
}
