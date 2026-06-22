const DIRECT_UPLOAD_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

// Cap the longest edge so huge phone photos (12MP+) don't blow up mobile
// memory during client-side processing (skin mask canvases, editor textures,
// background removal). Mobile (esp. iOS Safari) has a much tighter per-tab
// memory budget, so cap harder there. Depth/skin maps are sampled by UV, so
// downscaling does not affect output quality.
function maxDimension(): number {
  if (typeof navigator === 'undefined') return 2048;
  const ua = navigator.userAgent || '';
  const isMobile =
    /iPhone|iPad|iPod|Android/i.test(ua) ||
    // iPadOS reports a desktop UA but has touch.
    (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
  return isMobile ? 1280 : 2048;
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not read the selected image.'));
    };

    image.src = objectUrl;
  });
}

export async function normalizeImageFile(file: File): Promise<File> {
  if (!file.type || !file.type.startsWith('image/')) {
    throw new Error('Please choose an image file.');
  }

  const image = await loadImageFromFile(file);
  const srcW = image.naturalWidth || image.width;
  const srcH = image.naturalHeight || image.height;
  const scale = Math.min(1, maxDimension() / Math.max(srcW, srcH));

  // Already a browser-friendly format and within the size limit → use as-is.
  if (DIRECT_UPLOAD_TYPES.has(file.type) && scale === 1) return file;

  const w = Math.max(1, Math.round(srcW * scale));
  const h = Math.max(1, Math.round(srcH * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not prepare the image for upload.');
  ctx.drawImage(image, 0, 0, w, h);

  // JPEG (no alpha) stays JPEG for a small payload; everything else → PNG to
  // preserve transparency (e.g. tattoo cutouts).
  const outType = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, outType, outType === 'image/jpeg' ? 0.9 : undefined);
  });
  if (!blob) throw new Error('Could not process the selected image.');

  const ext = outType === 'image/jpeg' ? 'jpg' : 'png';
  const baseName = file.name.replace(/\.[^.]+$/, '') || 'upload';
  return new File([blob], `${baseName}.${ext}`, { type: outType });
}
