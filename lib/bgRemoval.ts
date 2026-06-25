// Tattoo background removal.
//
// Runs server-side via /api/bg-removal (Vercel Function → Replicate). It used
// to run on-device with transformers.js, but the model OOM-crashed iOS Safari,
// so it was moved to the serverless proxy (same pattern as depth).

import { toUploadJpeg } from '@/lib/imageUpload';

/**
 * No-op. Background removal now runs server-side, so there is no model to
 * warm up on the client. Kept so existing call sites don't need to change.
 */
export function preloadBgRemoval(): void {
  /* intentionally empty */
}

/**
 * Remove the background from an image, returning a transparent PNG as a
 * `data:image/png;base64,...` data URL.
 */
export async function removeBackground(file: Blob): Promise<string> {
  // Compress before upload to stay under Vercel's request size limit (4.5 MB).
  const form = new FormData();
  form.append('image', await toUploadJpeg(file));

  const res = await fetch('/api/bg-removal', { method: 'POST', body: form });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `Background removal failed (${res.status})`);
  }

  const { cutout_b64 } = (await res.json()) as { cutout_b64: string };
  return `data:image/png;base64,${cutout_b64}`;
}
