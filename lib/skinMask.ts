// Client-side skin mask generation.
//
// Mirrors the old Cloud Run worker's skin_mask service, but runs entirely in
// the browser via MediaPipe Tasks Vision (the same Multi-class Selfie Segmenter
// model: selfie_multiclass_256x256). Extracts body-skin (cat 2) + face-skin
// (cat 3), smooths the boundary, and returns an RGBA PNG data URL where
// RGB = white and ALPHA = the mask (255 = skin, 0 = non-skin) — exactly the
// shape the shader (uSkinMask.a) and blendIf expect.

const WASM_BASE = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm';
const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite';

const CATEGORY_BODY_SKIN = 2;
const CATEGORY_FACE_SKIN = 3;

// Cap segmentation resolution to bound mobile canvas memory.
const MAX_SEG_DIM = 1024;

/* eslint-disable @typescript-eslint/no-explicit-any */
let segmenterPromise: Promise<any> | null = null;

async function loadSegmenter() {
  if (!segmenterPromise) {
    segmenterPromise = (async () => {
      const { ImageSegmenter, FilesetResolver } = await import('@mediapipe/tasks-vision');
      const vision = await FilesetResolver.forVisionTasks(WASM_BASE);

      const create = (delegate: 'GPU' | 'CPU') =>
        ImageSegmenter.createFromOptions(vision, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate },
          runningMode: 'IMAGE',
          outputCategoryMask: true,
          outputConfidenceMasks: false,
        });

      try {
        return await create('GPU');
      } catch (err) {
        console.warn('[skinMask] GPU delegate failed, falling back to CPU:', err);
        return create('CPU');
      }
    })();

    segmenterPromise.catch(() => {
      segmenterPromise = null;
    });
  }
  return segmenterPromise;
}

/** Warm up the segmenter (download model + WASM + init). Safe to call repeatedly. */
export function preloadSkinMask(): void {
  if (typeof window === 'undefined') return;
  void loadSegmenter().catch(() => {});
}

async function toBitmap(source: Blob | HTMLImageElement): Promise<ImageBitmap> {
  if (source instanceof Blob) return createImageBitmap(source);
  return createImageBitmap(source);
}

/**
 * Generate a skin mask from a body image. Returns a `data:image/png;base64,...`
 * RGBA PNG (RGB white, alpha = skin mask) matching the previous server output.
 */
export async function createSkinMask(source: Blob | HTMLImageElement): Promise<string> {
  const segmenter = await loadSegmenter();
  const bitmap = await toBitmap(source);

  try {
    // Downscale large images before segmentation so the mask canvases stay
    // small — bounds memory on mobile (the model is 256px internally anyway,
    // and the mask is UV-sampled, so resolution beyond this is wasted).
    const maxSide = Math.max(bitmap.width, bitmap.height);
    let segInput: ImageBitmap | HTMLCanvasElement = bitmap;
    if (maxSide > MAX_SEG_DIM) {
      const s = MAX_SEG_DIM / maxSide;
      const sw = Math.max(1, Math.round(bitmap.width * s));
      const sh = Math.max(1, Math.round(bitmap.height * s));
      const sc = document.createElement('canvas');
      sc.width = sw;
      sc.height = sh;
      const sctx = sc.getContext('2d');
      if (!sctx) throw new Error('Could not get canvas context');
      sctx.drawImage(bitmap, 0, 0, sw, sh);
      segInput = sc;
    }

    const result = segmenter.segment(segInput);
    const categoryMask = result.categoryMask;
    const w: number = categoryMask.width;
    const h: number = categoryMask.height;
    const cats: Uint8Array = categoryMask.getAsUint8Array();

    // Build the raw binary alpha mask (skin = 255).
    const rawCanvas = document.createElement('canvas');
    rawCanvas.width = w;
    rawCanvas.height = h;
    const rawCtx = rawCanvas.getContext('2d');
    if (!rawCtx) throw new Error('Could not get canvas context');

    const imageData = rawCtx.createImageData(w, h);
    const px = imageData.data;
    for (let i = 0; i < cats.length; i++) {
      const isSkin = cats[i] === CATEGORY_BODY_SKIN || cats[i] === CATEGORY_FACE_SKIN;
      const o = i * 4;
      px[o] = 255;
      px[o + 1] = 255;
      px[o + 2] = 255;
      px[o + 3] = isSkin ? 255 : 0;
    }
    rawCtx.putImageData(imageData, 0, 0);
    categoryMask.close();

    // Smooth the boundary (approximates the worker's morphology + blur):
    // blur the alpha, then re-threshold to a clean binary edge.
    const outCanvas = document.createElement('canvas');
    outCanvas.width = w;
    outCanvas.height = h;
    const outCtx = outCanvas.getContext('2d');
    if (!outCtx) throw new Error('Could not get canvas context');

    const blurRadius = Math.max(2, Math.round(Math.min(w, h) * 0.01));
    outCtx.filter = `blur(${blurRadius}px)`;
    outCtx.drawImage(rawCanvas, 0, 0);
    outCtx.filter = 'none';

    const blurred = outCtx.getImageData(0, 0, w, h);
    const bpx = blurred.data;
    for (let i = 0; i < bpx.length; i += 4) {
      const a = bpx[i + 3] >= 127 ? 255 : 0;
      bpx[i] = 255;
      bpx[i + 1] = 255;
      bpx[i + 2] = 255;
      bpx[i + 3] = a;
    }
    outCtx.putImageData(blurred, 0, 0);

    return outCanvas.toDataURL('image/png');
  } finally {
    bitmap.close();
  }
}
