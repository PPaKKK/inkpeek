import type { LayerState } from '@/store/editorStore';

// Must match the base decal scale used in the shader (uDecalScale = scale * 0.3).
const BASE_DECAL_SCALE = 0.3;

export interface LoadedImage {
  element: HTMLImageElement;
  width: number;
  height: number;
}

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function loadImage(src: string): Promise<LoadedImage> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () =>
      resolve({ element: img, width: img.naturalWidth || img.width, height: img.naturalHeight || img.height });
    img.onerror = () => reject(new Error('Failed to load image.'));
    img.src = src;
  });
}

// "cover" fit: how the source photo maps onto the canvas (matches getCoverUvRect in the shader).
function getCoverTransform({
  imageWidth,
  imageHeight,
  canvasWidth,
  canvasHeight,
}: {
  imageWidth: number;
  imageHeight: number;
  canvasWidth: number;
  canvasHeight: number;
}) {
  const scale = Math.max(canvasWidth / imageWidth, canvasHeight / imageHeight);
  const drawnWidth = imageWidth * scale;
  const drawnHeight = imageHeight * scale;
  return {
    scale,
    offsetX: (canvasWidth - drawnWidth) / 2,
    offsetY: (canvasHeight - drawnHeight) / 2,
  };
}

function canvasToImagePixel({
  x,
  y,
  imageWidth,
  imageHeight,
  canvasWidth,
  canvasHeight,
}: {
  x: number;
  y: number;
  imageWidth: number;
  imageHeight: number;
  canvasWidth: number;
  canvasHeight: number;
}) {
  const { scale, offsetX, offsetY } = getCoverTransform({ imageWidth, imageHeight, canvasWidth, canvasHeight });
  return {
    x: clamp(Math.round((x - offsetX) / scale), 0, imageWidth - 1),
    y: clamp(Math.round((y - offsetY) / scale), 0, imageHeight - 1),
  };
}

// Axis-aligned bounding box (in canvas pixels) covering the given layers.
export function getLayersUnionBox({
  layers,
  layerImages,
  canvasWidth,
  canvasHeight,
}: {
  layers: LayerState[];
  layerImages: LoadedImage[];
  canvasWidth: number;
  canvasHeight: number;
}): Rect {
  let left = Number.POSITIVE_INFINITY;
  let top = Number.POSITIVE_INFINITY;
  let right = Number.NEGATIVE_INFINITY;
  let bottom = Number.NEGATIVE_INFINITY;

  layers.forEach((layer, index) => {
    const layerImage = layerImages[index];
    const aspect = layerImage.width / Math.max(1, layerImage.height);
    const widthPx = (layer.scaleX * BASE_DECAL_SCALE * canvasWidth) / Math.max(aspect, 0.0001);
    const heightPx = layer.scaleY * BASE_DECAL_SCALE * canvasHeight;
    const halfW = widthPx / 2;
    const halfH = heightPx / 2;
    const angle = (layer.rotation * Math.PI) / 180;
    const cos = Math.abs(Math.cos(angle));
    const sin = Math.abs(Math.sin(angle));
    const bboxHalfW = halfW * cos + halfH * sin;
    const bboxHalfH = halfW * sin + halfH * cos;

    left = Math.min(left, layer.x - bboxHalfW);
    right = Math.max(right, layer.x + bboxHalfW);
    top = Math.min(top, layer.y - bboxHalfH);
    bottom = Math.max(bottom, layer.y + bboxHalfH);
  });

  return {
    left: clamp(Math.floor(left), 0, canvasWidth - 1),
    top: clamp(Math.floor(top), 0, canvasHeight - 1),
    right: clamp(Math.ceil(right), 0, canvasWidth - 1),
    bottom: clamp(Math.ceil(bottom), 0, canvasHeight - 1),
  };
}

// Collect BT.709 luminances (0..255) of skin pixels under the given canvas region.
export function sampleSkinLuminances({
  bodyImage,
  skinMaskImage,
  canvasWidth,
  canvasHeight,
  bounds,
}: {
  bodyImage: LoadedImage;
  skinMaskImage: LoadedImage;
  canvasWidth: number;
  canvasHeight: number;
  bounds: Rect;
}): number[] {
  const bodyCanvas = document.createElement('canvas');
  bodyCanvas.width = bodyImage.width;
  bodyCanvas.height = bodyImage.height;
  const bodyCtx = bodyCanvas.getContext('2d', { willReadFrequently: true });

  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = skinMaskImage.width;
  maskCanvas.height = skinMaskImage.height;
  const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true });

  if (!bodyCtx || !maskCtx) {
    throw new Error('Could not prepare canvas for auto blend.');
  }

  bodyCtx.drawImage(bodyImage.element, 0, 0, bodyImage.width, bodyImage.height);
  maskCtx.drawImage(skinMaskImage.element, 0, 0, skinMaskImage.width, skinMaskImage.height);

  const bodyPixels = bodyCtx.getImageData(0, 0, bodyImage.width, bodyImage.height).data;
  const maskPixels = maskCtx.getImageData(0, 0, skinMaskImage.width, skinMaskImage.height).data;
  const luminances: number[] = [];
  const step = 2;

  for (let y = bounds.top; y <= bounds.bottom; y += step) {
    for (let x = bounds.left; x <= bounds.right; x += step) {
      const bodyCoord = canvasToImagePixel({ x, y, imageWidth: bodyImage.width, imageHeight: bodyImage.height, canvasWidth, canvasHeight });
      const maskCoord = canvasToImagePixel({ x, y, imageWidth: skinMaskImage.width, imageHeight: skinMaskImage.height, canvasWidth, canvasHeight });

      const bodyIdx = (bodyCoord.y * bodyImage.width + bodyCoord.x) * 4;
      const maskIdx = (maskCoord.y * skinMaskImage.width + maskCoord.x) * 4;
      const maskAlpha = Math.max(maskPixels[maskIdx + 3], maskPixels[maskIdx]);

      if (maskAlpha < 32) continue;

      const r = bodyPixels[bodyIdx];
      const g = bodyPixels[bodyIdx + 1];
      const b = bodyPixels[bodyIdx + 2];
      luminances.push(0.2126 * r + 0.7152 * g + 0.0722 * b);
    }
  }

  return luminances;
}

export function percentile(values: number[], percentileValue: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const idx = Math.min(
    sorted.length - 1,
    Math.max(0, Math.round((percentileValue / 100) * (sorted.length - 1))),
  );
  return sorted[idx];
}

// Compute Blend If highlight-fade handles (C, D) from skin luminance under a layer.
// Returns null when not enough skin was found. Shadows (A, B) stay at 0.
export async function computeAutoBlendIf({
  bodyImageUrl,
  skinMaskUrl,
  layer,
  canvasWidth,
  canvasHeight,
}: {
  bodyImageUrl: string;
  skinMaskUrl: string;
  layer: LayerState;
  canvasWidth: number;
  canvasHeight: number;
}): Promise<{ a: number; b: number; c: number; d: number } | null> {
  const [bodyImage, skinMaskImage, layerImage] = await Promise.all([
    loadImage(bodyImageUrl),
    loadImage(skinMaskUrl),
    loadImage(layer.imageUrl),
  ]);

  const bounds = getLayersUnionBox({ layers: [layer], layerImages: [layerImage], canvasWidth, canvasHeight });
  const luminances = sampleSkinLuminances({ bodyImage, skinMaskImage, canvasWidth, canvasHeight, bounds });

  if (luminances.length < 24) return null;

  // Anchor the fade to this photo's own luminance distribution instead of
  // absolute thresholds: only the genuinely brightest skin under the tattoo
  // (top ~10%) fades, regardless of overall exposure or skin tone.
  let c = Math.round(percentile(luminances, 90));
  let d = Math.round(percentile(luminances, 99));
  if (d - c < 20) d = c + 20; // keep the ramp soft, never a hard cut
  if (d > 255) {
    d = 255;
    c = Math.min(c, 235);
  }
  return { a: 0, b: 0, c, d };
}
