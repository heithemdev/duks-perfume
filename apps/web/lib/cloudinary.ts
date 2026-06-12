// apps/web/lib/cloudinary.ts
// Purpose: Server-only Cloudinary helpers for upload, delete, delivery URL generation, and resilient source resolution for stored assets.
// Linked to: apps/web/app/api/upload/image/route.ts, apps/web/lib/shopping.ts, and any product create/update server action.
// Do not import this file into client components.

import "server-only";

import { randomUUID } from "node:crypto";
import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";

export type CloudinaryUploadedImage = {
  publicId: string;
  secureUrl: string;
  width: number | null;
  height: number | null;
  format: string | null;
  bytes: number | null;
  originalFilename: string | null;
};

const IMAGE_MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

type UploadFolder = "laibi/products" | "laibi/categories";

type CloudinaryUrlParts = {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
};

type CloudinaryTransformOptions = {
  width?: number;
  height?: number;
  crop?: "fill" | "fit" | "limit" | "pad" | "scale" | "thumb";
};

function parseCloudinaryUrl(): CloudinaryUrlParts {
  const cloudinaryUrl = process.env.CLOUDINARY_URL;

  if (!cloudinaryUrl) {
    throw new Error("Missing CLOUDINARY_URL in environment variables.");
  }

  let parsed: URL;

  try {
    parsed = new URL(cloudinaryUrl);
  } catch {
    throw new Error("CLOUDINARY_URL is invalid.");
  }

  if (parsed.protocol !== "cloudinary:") {
    throw new Error("CLOUDINARY_URL must start with cloudinary://");
  }

  const cloudName = parsed.hostname;
  const apiKey = decodeURIComponent(parsed.username);
  const apiSecret = decodeURIComponent(parsed.password);

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("CLOUDINARY_URL is missing cloud name, api key, or api secret.");
  }

  return {
    cloudName,
    apiKey,
    apiSecret,
  };
}

const cloudinaryParts = parseCloudinaryUrl();

cloudinary.config({
  cloud_name: cloudinaryParts.cloudName,
  api_key: cloudinaryParts.apiKey,
  api_secret: cloudinaryParts.apiSecret,
  secure: true,
});

function sanitizeBaseName(fileName: string): string {
  const withoutExtension = fileName.replace(/\.[^.]+$/, "");

  const safe = withoutExtension
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  return safe || "image";
}

function buildPublicId(fileName: string): string {
  const baseName = sanitizeBaseName(fileName);
  const suffix = randomUUID().slice(0, 8);

  return `${baseName}-${suffix}`;
}

function validateImageFile(file: File): void {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    throw new Error("Unsupported image type. Use JPG, PNG, WEBP, or AVIF.");
  }

  if (file.size > IMAGE_MAX_BYTES) {
    throw new Error("Image is too large. Maximum size is 8 MB.");
  }
}

async function fileToBuffer(file: File): Promise<Buffer> {
  const arrayBuffer = await file.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

function uploadBuffer(
  buffer: Buffer,
  options: {
    folder: UploadFolder;
    publicId: string;
    originalFilename: string | null;
  },
): Promise<UploadApiResponse> {
  return new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: "image",
        folder: options.folder,
        public_id: options.publicId,
        display_name: options.originalFilename ?? options.publicId,
        overwrite: false,
        use_filename: false,
        unique_filename: false,
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (!result) {
          reject(new Error("Cloudinary returned no upload result."));
          return;
        }

        resolve(result);
      },
    );

    stream.end(buffer);
  });
}

function normalizeStoredText(value: string | null | undefined): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function isHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function extractPublicIdFromCloudinaryUrl(
  value: string | null | undefined,
): string | null {
  const normalized = normalizeStoredText(value);

  if (!normalized || !isHttpUrl(normalized)) {
    return null;
  }

  let parsed: URL;

  try {
    parsed = new URL(normalized);
  } catch {
    return null;
  }

  if (!parsed.hostname.endsWith("res.cloudinary.com")) {
    return null;
  }

  const pathname = decodeURIComponent(parsed.pathname);
  const uploadMarker = "/image/upload/";
  const markerIndex = pathname.indexOf(uploadMarker);

  if (markerIndex === -1) {
    return null;
  }

  let remainder = pathname.slice(markerIndex + uploadMarker.length).replace(/^\/+/, "");

  // Cloudinary delivery URLs normally contain optional transforms and then /v123/... .
  // We strip everything up to the version segment because that is the stable boundary
  // between delivery options and the actual public ID path.
  const versionMatch = remainder.match(/(?:^|\/)v\d+\//);

  if (!versionMatch || versionMatch.index === undefined) {
    return null;
  }

  remainder = remainder.slice(versionMatch.index + versionMatch[0].length);

  const publicId = remainder
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.[a-z0-9]+$/i, "");

  return publicId.length > 0 ? publicId : null;
}

export function normalizeStoredCloudinaryPublicId(
  value: string | null | undefined,
): string | null {
  const normalized = normalizeStoredText(value);

  if (!normalized) {
    return null;
  }

  if (isHttpUrl(normalized)) {
    return extractPublicIdFromCloudinaryUrl(normalized);
  }

  const publicId = normalized
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.[a-z0-9]+$/i, "");

  return publicId.length > 0 ? publicId : null;
}

export function getOptimizedImageUrl(
  publicId: string,
  options?: CloudinaryTransformOptions,
): string {
  const normalizedPublicId = normalizeStoredCloudinaryPublicId(publicId);

  if (!normalizedPublicId) {
    throw new Error("Cannot generate a Cloudinary URL without a valid public ID.");
  }

  const hasResize =
    typeof options?.width === "number" || typeof options?.height === "number";

  return cloudinary.url(normalizedPublicId, {
    secure: true,
    fetch_format: "auto",
    quality: "auto",
    width: options?.width,
    height: options?.height,
    crop: hasResize ? (options?.crop ?? "fill") : undefined,
  });
}

export function resolveBestImageSrc(input: {
  url?: string | null;
  publicId?: string | null;
  fallbackSrc: string;
  transform?: CloudinaryTransformOptions;
}): string {
  const directUrl = normalizeStoredText(input.url);

  // Prefer the stored delivery URL first.
  // This keeps seeded or migrated records working even if the saved public ID is stale.
  if (directUrl) {
    return directUrl;
  }

  const normalizedPublicId = normalizeStoredCloudinaryPublicId(input.publicId);

  if (normalizedPublicId) {
    return getOptimizedImageUrl(normalizedPublicId, input.transform);
  }

  return input.fallbackSrc;
}

export async function uploadImage(
  file: File,
  folder: UploadFolder = "laibi/products",
): Promise<CloudinaryUploadedImage> {
  validateImageFile(file);

  const buffer = await fileToBuffer(file);
  const publicId = buildPublicId(file.name);

  const result = await uploadBuffer(buffer, {
    folder,
    publicId,
    originalFilename: file.name || null,
  });

  return {
    publicId: result.public_id,
    secureUrl: result.secure_url,
    width: typeof result.width === "number" ? result.width : null,
    height: typeof result.height === "number" ? result.height : null,
    format: result.format ?? null,
    bytes: typeof result.bytes === "number" ? result.bytes : null,
    originalFilename: file.name || null,
  };
}

export async function uploadImages(
  files: File[],
  folder: UploadFolder = "laibi/products",
): Promise<CloudinaryUploadedImage[]> {
  const uploadedImages: CloudinaryUploadedImage[] = [];

  for (const file of files) {
    const uploadedImage = await uploadImage(file, folder);
    uploadedImages.push(uploadedImage);
  }

  return uploadedImages;
}

export async function deleteImage(publicId: string): Promise<boolean> {
  const normalizedPublicId = normalizeStoredCloudinaryPublicId(publicId);

  if (!normalizedPublicId) {
    return false;
  }

  const result = await cloudinary.uploader.destroy(normalizedPublicId, {
    resource_type: "image",
    invalidate: true,
  });

  return result.result === "ok" || result.result === "not found";
}

export function getFilesFromFormData(
  formData: FormData,
  fieldName = "images",
): File[] {
  return formData
    .getAll(fieldName)
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);
}

export function parseUploadedImagesJson(
  value: FormDataEntryValue | null,
): CloudinaryUploadedImage[] {
  if (typeof value !== "string" || value.trim().length === 0) {
    return [];
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(value);
  } catch {
    throw new Error("Invalid uploadedImages JSON payload.");
  }

  if (!Array.isArray(parsed)) {
    throw new Error("uploadedImages must be an array.");
  }

  return parsed.map((item) => {
    if (typeof item !== "object" || item === null) {
      throw new Error("Invalid uploaded image object.");
    }

    const maybeImage = item as Partial<CloudinaryUploadedImage>;

    if (
      typeof maybeImage.publicId !== "string" ||
      typeof maybeImage.secureUrl !== "string"
    ) {
      throw new Error("Uploaded image is missing required fields.");
    }

    return {
      publicId: maybeImage.publicId,
      secureUrl: maybeImage.secureUrl,
      width: typeof maybeImage.width === "number" ? maybeImage.width : null,
      height: typeof maybeImage.height === "number" ? maybeImage.height : null,
      format: typeof maybeImage.format === "string" ? maybeImage.format : null,
      bytes: typeof maybeImage.bytes === "number" ? maybeImage.bytes : null,
      originalFilename:
        typeof maybeImage.originalFilename === "string"
          ? maybeImage.originalFilename
          : null,
    };
  });
}