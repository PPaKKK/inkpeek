'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Canvas } from '@react-three/fiber';
import { useEditorStore, type LayerState } from '@/store/editorStore';
import { TattooScene } from './TattooScene';
import { useCanvasGestures } from './useCanvasGestures';

const BASE_DECAL_SCALE = 0.3;
const MIN_LAYER_SCALE = 0.05;

interface LayerBox {
  width: number;
  height: number;
  aspect: number;
  perspectiveScale: number;
}

type TransformMode = 'move' | 'rotate' | 'scale-x' | 'scale-y' | 'scale-xy';

interface ActiveTransform {
  mode: TransformMode;
  id: string;
  startPointerX: number;
  startPointerY: number;
  startX: number;
  startY: number;
  startScaleX: number;
  startScaleY: number;
  aspect: number;
  perspectiveScale: number;
}

function loadImageAspect(url: string): Promise<number> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1);
    img.onerror = () => resolve(1);
    img.src = url;
  });
}

async function loadImagePixels(url: string) {
  return new Promise<{ width: number; height: number; data: Uint8ClampedArray } | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) { resolve(null); return; }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve({ width: canvas.width, height: canvas.height, data: ctx.getImageData(0, 0, canvas.width, canvas.height).data });
      } catch { resolve(null); }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function rotatePoint(x: number, y: number, angleDeg: number) {
  const angle = (angleDeg * Math.PI) / 180;
  return { x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) };
}

function sampleDepthAtCanvasPoint(
  pixels: { width: number; height: number; data: Uint8ClampedArray } | null,
  canvasX: number, canvasY: number, canvasWidth: number, canvasHeight: number,
) {
  if (!pixels) return 0;
  const px = Math.max(0, Math.min(pixels.width - 1, Math.round((canvasX / canvasWidth) * (pixels.width - 1))));
  const py = Math.max(0, Math.min(pixels.height - 1, Math.round((canvasY / canvasHeight) * (pixels.height - 1))));
  return pixels.data[(py * pixels.width + px) * 4] / 255;
}

function getLayerBox(layer: LayerState, aspect: number, canvasWidth: number, canvasHeight: number, perspectiveK: number, depthValue: number): LayerBox {
  const perspectiveScale = 1 + perspectiveK * depthValue;
  return {
    width: ((layer.scaleX * BASE_DECAL_SCALE * canvasWidth) / Math.max(aspect, 0.0001)) * perspectiveScale,
    height: layer.scaleY * BASE_DECAL_SCALE * canvasHeight * perspectiveScale,
    aspect,
    perspectiveScale,
  };
}

function getResizeCursor(kind: TransformMode, rotation: number) {
  if (kind === 'rotate') return 'grab';
  if (kind === 'move') return 'move';
  const normalized = ((((rotation % 180) + 180) % 180) + 22.5) % 180;
  if (kind === 'scale-x') return normalized < 90 ? 'ew-resize' : 'ns-resize';
  if (kind === 'scale-y') return normalized < 90 ? 'ns-resize' : 'ew-resize';
  return normalized < 45 || normalized >= 135 ? 'nwse-resize' : 'nesw-resize';
}

const HANDLE_CN = 'absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 border-2 border-[#2291ff] bg-white shadow-sm';

export function ThreeCanvas({
  onCanvasReady,
  canvasScale = 1,
}: {
  onCanvasReady?: (canvas: HTMLCanvasElement | null) => void;
  canvasScale?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const canvasWidth = useEditorStore((s) => s.canvasWidth);
  const canvasHeight = useEditorStore((s) => s.canvasHeight);
  const bodyImageUrl = useEditorStore((s) => s.bodyImageUrl);
  const depthMapUrl = useEditorStore((s) => s.depthMapUrl);
  const perspectiveK = useEditorStore((s) => s.perspectiveK);
  const layers = useEditorStore((s) => s.layers);
  const selectedId = useEditorStore((s) => s.selectedId);
  const selectLayer = useEditorStore((s) => s.selectLayer);
  const updateLayer = useEditorStore((s) => s.updateLayer);
  const [imageAspects, setImageAspects] = useState<Record<string, number>>({});
  const [depthPixels, setDepthPixels] = useState<{ width: number; height: number; data: Uint8ClampedArray } | null>(null);
  const activeTransformRef = useRef<ActiveTransform | null>(null);

  useCanvasGestures(containerRef, canvasScale);

  useEffect(() => { setIsMobile(window.matchMedia('(pointer: coarse)').matches); }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onTwoFingerStart = (e: TouchEvent) => { if (e.touches.length >= 2) activeTransformRef.current = null; };
    el.addEventListener('touchstart', onTwoFingerStart, { passive: true });
    return () => el.removeEventListener('touchstart', onTwoFingerStart);
  }, []);

  const onCanvasReadyRef = useRef(onCanvasReady);
  onCanvasReadyRef.current = onCanvasReady;
  const handleCanvasRef = useCallback((canvas: HTMLCanvasElement | null) => {
    onCanvasReadyRef.current?.(canvas);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const urls = [...new Set(layers.map((l) => l.imageUrl))];
    const missing = urls.filter((url) => imageAspects[url] == null);
    if (missing.length === 0) return;
    void Promise.all(missing.map(async (url) => [url, await loadImageAspect(url)] as const)).then((entries) => {
      if (cancelled) return;
      setImageAspects((prev) => { const next = { ...prev }; for (const [url, a] of entries) next[url] = a; return next; });
    });
    return () => { cancelled = true; };
  }, [layers, imageAspects]);

  useEffect(() => {
    let cancelled = false;
    if (!depthMapUrl || perspectiveK <= 0) { setDepthPixels(null); return; }
    void loadImagePixels(depthMapUrl).then((px) => { if (!cancelled) setDepthPixels(px); });
    return () => { cancelled = true; };
  }, [depthMapUrl, perspectiveK]);

  const overlayLayers = useMemo(
    () =>
      [...layers].sort((a, b) => a.orderIndex - b.orderIndex).map((layer) => ({
        layer,
        box: getLayerBox(layer, imageAspects[layer.imageUrl] ?? 1, canvasWidth, canvasHeight, perspectiveK, sampleDepthAtCanvasPoint(depthPixels, layer.x, layer.y, canvasWidth, canvasHeight)),
      })),
    [canvasHeight, canvasWidth, depthPixels, imageAspects, layers, perspectiveK],
  );

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const active = activeTransformRef.current;
      if (!active) return;
      const layer = layers.find((l) => l.id === active.id);
      if (!layer) return;

      if (active.mode === 'move') {
        updateLayer(active.id, {
          x: active.startX + (e.clientX - active.startPointerX) / canvasScale,
          y: active.startY + (e.clientY - active.startPointerY) / canvasScale,
        });
        return;
      }

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const centerX = rect.left + layer.x * canvasScale;
      const centerY = rect.top + layer.y * canvasScale;
      const pointerX = e.clientX - centerX;
      const pointerY = e.clientY - centerY;

      if (active.mode === 'rotate') {
        updateLayer(active.id, { rotation: Math.atan2(pointerY, pointerX) * (180 / Math.PI) + 90 });
        return;
      }

      const local = rotatePoint(pointerX, pointerY, -layer.rotation);
      const updates: Partial<Pick<LayerState, 'scaleX' | 'scaleY'>> = {};

      if (active.mode === 'scale-xy') {
        const startHalfW = ((active.startScaleX * BASE_DECAL_SCALE * canvasWidth) / Math.max(active.aspect, 0.0001)) * active.perspectiveScale / 2;
        const startHalfH = (active.startScaleY * BASE_DECAL_SCALE * canvasHeight * active.perspectiveScale) / 2;
        const s = Math.max(MIN_LAYER_SCALE, Math.max(Math.abs(local.x) / Math.max(startHalfW, 1), Math.abs(local.y) / Math.max(startHalfH, 1)));
        updateLayer(active.id, { scaleX: active.startScaleX * s, scaleY: active.startScaleY * s });
        return;
      }
      if (active.mode === 'scale-x') updates.scaleX = Math.max(MIN_LAYER_SCALE, (Math.abs(local.x) * 2 * active.aspect) / (BASE_DECAL_SCALE * canvasWidth * active.perspectiveScale));
      if (active.mode === 'scale-y') updates.scaleY = Math.max(MIN_LAYER_SCALE, (Math.abs(local.y) * 2) / (BASE_DECAL_SCALE * canvasHeight * active.perspectiveScale));
      updateLayer(active.id, updates);
    };

    const onPointerUp = () => { activeTransformRef.current = null; };
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [canvasHeight, canvasWidth, canvasScale, layers, updateLayer]);

  function startTransform(e: ReactPointerEvent<HTMLDivElement>, layer: LayerState, aspect: number, perspectiveScale: number, mode: TransformMode) {
    e.preventDefault();
    e.stopPropagation();
    selectLayer(layer.id);
    activeTransformRef.current = {
      mode, id: layer.id,
      startPointerX: e.clientX, startPointerY: e.clientY,
      startX: layer.x, startY: layer.y,
      startScaleX: layer.scaleX, startScaleY: layer.scaleY,
      aspect, perspectiveScale,
    };
  }

  return (
    <div
      ref={containerRef}
      className="rounded-lg shadow-inner"
      style={{ width: canvasWidth, height: canvasHeight, touchAction: 'none', position: 'relative' }}
    >
      {bodyImageUrl && (
        <img
          src={bodyImageUrl}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
          alt=""
        />
      )}
      <Canvas
        ref={handleCanvasRef}
        flat orthographic
        camera={{ position: [0, 0, 5], zoom: 1, near: 0.1, far: 100 }}
        gl={{ preserveDrawingBuffer: true, antialias: true, alpha: true }}
        style={{ position: 'absolute', top: 0, left: 0, zIndex: 1, mixBlendMode: 'multiply' }}
        resize={{ offsetSize: true }}
      >
        <TattooScene />
      </Canvas>
      <div
        style={{ position: 'absolute', inset: 0, zIndex: 2 }}
        onPointerDown={() => selectLayer(null)}
      >
        {overlayLayers.map(({ layer, box }) => {
          const isSelected = layer.id === selectedId;
          const commonStyle = {
            position: 'absolute' as const,
            left: layer.x, top: layer.y,
            width: box.width, height: box.height,
            transform: `translate(-50%, -50%) rotate(${layer.rotation}deg)`,
            transformOrigin: 'center center',
            zIndex: layer.orderIndex + 1,
          };
          return (
            <div key={layer.id} style={commonStyle} onPointerDown={(e) => { if (!isSelected) { e.stopPropagation(); selectLayer(layer.id); } }}>
              {isMobile ? (
                <div className="absolute inset-0" style={{ cursor: 'move' }} onPointerDown={(e) => { e.stopPropagation(); if (!isSelected) selectLayer(layer.id); startTransform(e, layer, box.aspect, box.perspectiveScale, 'move'); }} />
              ) : isSelected ? (
                <>
                  <div className="absolute inset-0 border-2 border-[#2291ff]" style={{ cursor: getResizeCursor('move', layer.rotation) }} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'move')} />
                  <div className="absolute left-1/2 top-0 h-10 w-0.5 -translate-x-1/2 -translate-y-full bg-[#2291ff]" />
                  <div className={`${HANDLE_CN} left-1/2 top-0 -translate-y-[calc(100%+1.5rem)]`} style={{ cursor: getResizeCursor('rotate', layer.rotation) }} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'rotate')} />
                  <Handle className="-left-0.5 top-1/2" cursor={getResizeCursor('scale-x', layer.rotation)} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'scale-x')} />
                  <Handle className="left-full top-1/2" cursor={getResizeCursor('scale-x', layer.rotation)} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'scale-x')} />
                  <Handle className="left-1/2 top-0" cursor={getResizeCursor('scale-y', layer.rotation)} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'scale-y')} />
                  <Handle className="left-1/2 top-full" cursor={getResizeCursor('scale-y', layer.rotation)} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'scale-y')} />
                  <Handle className="left-0 top-0" cursor={getResizeCursor('scale-xy', layer.rotation)} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'scale-xy')} />
                  <Handle className="left-full top-0" cursor={getResizeCursor('scale-xy', layer.rotation)} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'scale-xy')} />
                  <Handle className="left-0 top-full" cursor={getResizeCursor('scale-xy', layer.rotation)} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'scale-xy')} />
                  <Handle className="left-full top-full" cursor={getResizeCursor('scale-xy', layer.rotation)} onPointerDown={(e) => startTransform(e, layer, box.aspect, box.perspectiveScale, 'scale-xy')} />
                </>
              ) : (
                <button type="button" aria-label="Select tattoo" className="absolute inset-0 cursor-pointer rounded" style={{ background: 'transparent' }} onPointerDown={(e) => { e.stopPropagation(); selectLayer(layer.id); }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Handle({ className, cursor, onPointerDown }: { className: string; cursor: string; onPointerDown: (e: ReactPointerEvent<HTMLDivElement>) => void }) {
  return <div className={`${HANDLE_CN} ${className}`} style={{ cursor }} onPointerDown={onPointerDown} />;
}
