import { v2 as cloudinary } from 'cloudinary';
import { isCloudinaryConfigured } from './supabase/config';

let configured = false;

function ensureCloudinaryConfigured() {
  if (!isCloudinaryConfigured()) {
    throw new Error(
      'Cloudinary is not configured. Set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.'
    );
  }
  if (!configured) {
    cloudinary.config({
      cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
    configured = true;
  }
}

export interface SignedUploadParams {
  signature: string;
  timestamp: number;
  cloudName: string;
  apiKey: string;
  folder: string;
}

/**
 * Generates a short-lived server-signed upload signature for direct browser uploads
 * to Cloudinary without ever exposing CLOUDINARY_API_SECRET to the client.
 */
export function generateUploadSignature(folder = 'niforix'): SignedUploadParams {
  ensureCloudinaryConfigured();

  const timestamp = Math.round(Date.now() / 1000);
  const safeFolder = folder.replace(/[^a-zA-Z0-9/_-]/g, '') || 'niforix';

  const signature = cloudinary.utils.api_sign_request(
    {
      timestamp,
      folder: safeFolder,
    },
    process.env.CLOUDINARY_API_SECRET!
  );

  return {
    signature,
    timestamp,
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!,
    apiKey: process.env.CLOUDINARY_API_KEY!,
    folder: safeFolder,
  };
}

export async function deleteCloudinaryAsset(publicId: string) {
  ensureCloudinaryConfigured();
  return cloudinary.uploader.destroy(publicId);
}

export function getOptimizedCloudinaryUrl(
  publicIdOrUrl: string,
  options?: { width?: number; height?: number; crop?: string }
): string {
  if (!publicIdOrUrl) return '';
  if (publicIdOrUrl.startsWith('/') || publicIdOrUrl.startsWith('http')) {
    return publicIdOrUrl;
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return publicIdOrUrl;

  const transforms = ['f_auto', 'q_auto'];
  if (options?.width) transforms.push(`w_${options.width}`);
  if (options?.height) transforms.push(`h_${options.height}`);
  if (options?.crop) transforms.push(`c_${options.crop}`);

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms.join(',')}/${publicIdOrUrl}`;
}
