// Client-side tattoo background removal.
//
// Runs the RMBG-1.4 (ISNet-family) model directly in the browser via
// transformers.js — no server round-trip, no cold start, image never leaves
// the device. Prefers WebGPU (fp16, ~1s), falls back to WASM/CPU (~8s) on
// browsers without WebGPU.
//
// The model + processor are cached in module scope so the heavy load
// (download + shader compilation) happens once per page session. Call
// preloadBgRemoval() early (e.g. on the upload page) to warm it up before the
// user actually submits.

const MODEL_ID = 'briaai/RMBG-1.4';

// Cap inference resolution to bound mobile memory (the cutout is a layer).
const MAX_INFER_DIM = 1024;

type Backend = 'webgpu' | 'wasm';

// transformers.js types are loaded lazily; keep these loose to avoid importing
// the (heavy) package at module-eval time.
/* eslint-disable @typescript-eslint/no-explicit-any */
let tfPromise: Promise<any> | null = null;
let modelPromise: Promise<{ model: any; processor: any; backend: Backend }> | null = null;

async function loadTransformers() {
  if (!tfPromise) {
    tfPromise = import('@huggingface/transformers').then((tf) => {
      // Models are fetched from the HF Hub, not bundled locally.
      tf.env.allowLocalModels = false;
      return tf;
    });
  }
  return tfPromise;
}

function hasWebGPU(): boolean {
  return typeof navigator !== 'undefined' && 'gpu' in navigator;
}

async function loadModel() {
  if (!modelPromise) {
    modelPromise = (async () => {
      const tf = await loadTransformers();

      const tryLoad = async (backend: Backend) => {
        const model = await tf.AutoModel.from_pretrained(MODEL_ID, {
          device: backend,
          // q8 (~44MB) instead of fp16/fp32 (88/176MB) — small enough to load
          // on memory-constrained mobile browsers (iOS Safari). Quality is
          // virtually identical for high-contrast line-art tattoo cutouts.
          dtype: 'q8',
          // Only surface Error+ from onnxruntime (silences the benign
          // "node assigned to CPU" WebGPU warnings).
          session_options: { logSeverityLevel: 3 },
        });
        const processor = await tf.AutoProcessor.from_pretrained(MODEL_ID);
        return { model, processor, backend };
      };

      if (hasWebGPU()) {
        try {
          return await tryLoad('webgpu');
        } catch (err) {
          // Some browsers report WebGPU support but fail to create a session;
          // fall back to CPU rather than erroring the whole flow.
          console.warn('[bgRemoval] WebGPU init failed, falling back to WASM:', err);
        }
      }
      return tryLoad('wasm');
    })();

    // If the load fails, clear the cache so the next attempt can retry.
    modelPromise.catch(() => {
      modelPromise = null;
    });
  }
  return modelPromise;
}

/**
 * Warm up the model (download + init) ahead of time. Safe to call repeatedly;
 * only the first call does work. Never throws — warm-up failures are ignored
 * and surfaced later by removeBackground() if the user actually submits.
 */
export function preloadBgRemoval(): void {
  if (typeof window === 'undefined') return;
  void loadModel().catch(() => {});
}

/**
 * Remove the background from an image, returning a transparent PNG as a
 * `data:image/png;base64,...` data URL (same shape the previous server flow
 * returned, so callers don't need to change).
 */
export async function removeBackground(file: Blob): Promise<string> {
  const tf = await loadTransformers();
  const { model, processor } = await loadModel();

  const url = URL.createObjectURL(file);
  try {
    // Cap inference resolution to bound memory (canvas + GPU buffers) on
    // mobile. The cutout becomes a tattoo layer, so ~1024px is plenty.
    const full = await tf.RawImage.fromURL(url);
    const maxSide = Math.max(full.width, full.height);
    const image =
      maxSide > MAX_INFER_DIM
        ? await full.resize(
            Math.round((full.width * MAX_INFER_DIM) / maxSide),
            Math.round((full.height * MAX_INFER_DIM) / maxSide),
          )
        : full;

    const { pixel_values } = await processor(image);
    const { output } = await model({ input: pixel_values });

    // Model output is a single-channel mask in [0,1]; scale to [0,255] and
    // resize back to the original image dimensions.
    const mask = await tf.RawImage.fromTensor(output[0].mul(255).to('uint8')).resize(
      image.width,
      image.height,
    );

    // Composite the mask as the alpha channel of the original image.
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get canvas context');

    const bitmap = await createImageBitmap(file);
    ctx.drawImage(bitmap, 0, 0, image.width, image.height);
    bitmap.close();

    const imageData = ctx.getImageData(0, 0, image.width, image.height);
    const pixels = imageData.data;
    for (let i = 0; i < mask.data.length; i++) {
      pixels[i * 4 + 3] = mask.data[i];
    }
    ctx.putImageData(imageData, 0, 0);

    return canvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(url);
  }
}
