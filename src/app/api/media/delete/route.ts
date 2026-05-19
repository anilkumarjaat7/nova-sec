import type { NextRequest } from "next/server";
import { fail, handleRouteError, ok } from "@/lib/api/response";
import { cloudinaryDestroyUrl, getCloudinaryConfig, signCloudinaryParams } from "@/lib/cloudinary";
import { requireRole } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    await requireRole(["ADMIN", "SELLER"]);
    const { publicId } = await request.json();
    if (!publicId) return fail("VALIDATION_ERROR", "publicId is required.", 422);

    const { apiKey } = getCloudinaryConfig();
    const timestamp = Math.round(Date.now() / 1000);
    const signature = signCloudinaryParams({ public_id: publicId, timestamp });
    const body = new FormData();
    body.set("public_id", publicId);
    body.set("api_key", apiKey);
    body.set("timestamp", String(timestamp));
    body.set("signature", signature);

    await fetch(cloudinaryDestroyUrl(), { method: "POST", body });
    await prisma.media.deleteMany({ where: { publicId } });

    return ok({ publicId });
  } catch (error) {
    return handleRouteError(error);
  }
}
