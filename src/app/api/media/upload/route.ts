import type { NextRequest } from "next/server";
import { fail, handleRouteError, ok } from "@/lib/api/response";
import { cloudinaryUploadUrl, getCloudinaryConfig, signCloudinaryParams } from "@/lib/cloudinary";
import { requireRole } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const session = await requireRole(["ADMIN", "SELLER"]);
    const formData = await request.formData();
    const files = formData.getAll("files").filter((file): file is File => file instanceof File);
    const folder = String(formData.get("folder") ?? process.env.CLOUDINARY_UPLOAD_FOLDER ?? "nova");

    if (!files.length) {
      return fail("NO_FILES", "Upload at least one file.", 422);
    }

    const { apiKey } = getCloudinaryConfig();
    const assets = [];

    for (const file of files) {
      const timestamp = Math.round(Date.now() / 1000);
      const signature = signCloudinaryParams({ folder, timestamp });
      const uploadForm = new FormData();
      uploadForm.set("file", file);
      uploadForm.set("folder", folder);
      uploadForm.set("api_key", apiKey);
      uploadForm.set("timestamp", String(timestamp));
      uploadForm.set("signature", signature);

      const response = await fetch(cloudinaryUploadUrl(), {
        method: "POST",
        body: uploadForm,
      });

      if (!response.ok) {
        return fail("CLOUDINARY_UPLOAD_FAILED", "Cloudinary rejected an upload.", 502);
      }

      const uploaded = await response.json();
      const media = await prisma.media.create({
        data: {
          publicId: uploaded.public_id,
          url: uploaded.url,
          secureUrl: uploaded.secure_url,
          folder,
          fileName: file.name,
          width: uploaded.width,
          height: uploaded.height,
          size: uploaded.bytes,
          format: uploaded.format,
          type: uploaded.resource_type === "image" ? "IMAGE" : uploaded.resource_type === "video" ? "VIDEO" : "OTHER",
          uploadedById: session.user.id,
        },
      });

      assets.push({
        id: media.id,
        publicId: media.publicId,
        secureUrl: media.secureUrl,
        width: media.width,
        height: media.height,
      });
    }

    return ok({ assets }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
