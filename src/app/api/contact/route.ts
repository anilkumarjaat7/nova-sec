import type { NextRequest } from "next/server";
import { rateLimit } from "@/lib/api/rate-limit";
import { fail, handleRouteError, ok } from "@/lib/api/response";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, { limit: 5, windowMs: 60_000 });
  if (!limited.success) return fail("RATE_LIMITED", "Too many contact attempts.", 429);

  try {
    const payload = await request.json();
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      return fail("VALIDATION_ERROR", "Invalid contact message.", 422, parsed.error.flatten());
    }

    const message = await prisma.contactMessage.create({
      data: parsed.data,
    });

    return ok({ id: message.id });
  } catch (error) {
    return handleRouteError(error);
  }
}
