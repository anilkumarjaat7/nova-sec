import crypto from "node:crypto";

const cloudName =
  process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

export function getCloudinaryConfig() {
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary credentials are not configured.");
  }

  return { cloudName, apiKey, apiSecret };
}

export function signCloudinaryParams(params: Record<string, string | number>) {
  const { apiSecret } = getCloudinaryConfig();
  const payload = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return crypto.createHash("sha1").update(`${payload}${apiSecret}`).digest("hex");
}

export function cloudinaryUploadUrl() {
  const { cloudName: configuredCloudName } = getCloudinaryConfig();
  return `https://api.cloudinary.com/v1_1/${configuredCloudName}/auto/upload`;
}

export function cloudinaryDestroyUrl() {
  const { cloudName: configuredCloudName } = getCloudinaryConfig();
  return `https://api.cloudinary.com/v1_1/${configuredCloudName}/image/destroy`;
}
