'use client';

import { useEffect, useRef, useState } from 'react';

// Interactive teaching replica of the editor's Blend If slider for the
// realistic-blending guide — wired to a real inkPEEK preview.
//
// Two pixel-aligned photos (bare skin / same frame with the tattoo composited,
// blend off) are mixed per pixel on a canvas: each pixel's ink weight comes
// from the bare skin's luminance run through the A·B·C·D ramp — the same rule
// the editor's shader applies. Drag the handles and the ink reacts live.
//
//   A..B  shadow fade-in ramp   (ink hidden below A, full by B)
//   B..C  full ink
//   C..D  highlight fade-out ramp (ink gone past D)
//
// SSR / no-JS safe: a plain <img> of the tattooed photo renders until the
// canvas takes over. All explanatory text lives in the page.
// Auto Apply values validated by hand for this exact shoulder photo.
const DEFAULTS = { a: 0, b: 0, c: 192, d: 225 };
const SKIN_SRC = '/guides/blend-demo-skin.webp';
const INK_SRC = '/guides/blend-demo-ink.webp';
const W = 800;
const H = 750;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`load failed: ${src}`));
    img.src = src;
  });
}

export function BlendIfDemo() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pixelsRef = useRef<{ skin: Uint8ClampedArray; ink: Uint8ClampedArray; lum: Uint8Array } | null>(null);
  const rafRef = useRef(0);
  const [v, setV] = useState(DEFAULTS);
  const [canvasReady, setCanvasReady] = useState(false);
  const isDefault = v.a === DEFAULTS.a && v.b === DEFAULTS.b && v.c === DEFAULTS.c && v.d === DEFAULTS.d;

  // Load both photos once, precompute the skin-luminance map.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [skinImg, inkImg] = await Promise.all([loadImage(SKIN_SRC), loadImage(INK_SRC)]);
        if (cancelled) return;
        const read = (img: HTMLImageElement) => {
          const c = document.createElement('canvas');
          c.width = W;
          c.height = H;
          const ctx = c.getContext('2d', { willReadFrequently: true });
          if (!ctx) throw new Error('no 2d context');
          ctx.drawImage(img, 0, 0, W, H);
          return ctx.getImageData(0, 0, W, H).data;
        };
        const skin = read(skinImg);
        const ink = read(inkImg);
        const lum = new Uint8Array(W * H);
        for (let i = 0, p = 0; i < lum.length; i++, p += 4) {
          lum[i] = 0.2126 * skin[p] + 0.7152 * skin[p + 1] + 0.0722 * skin[p + 2];
        }
        pixelsRef.current = { skin, ink, lum };
        setCanvasReady(true);
      } catch {
        // Canvas demo unavailable — the static <img> fallback stays visible.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Repaint (rAF-throttled) whenever handles move.
  useEffect(() => {
    if (!canvasReady) return;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const px = pixelsRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!px || !canvas || !ctx) return;

      // 256-entry ink-weight lookup from the A·B·C·D ramp.
      const lut = new Float32Array(256);
      for (let l = 0; l < 256; l++) {
        let w = 1;
        if (l <= v.a) w = 0;
        else if (l < v.b) w = (l - v.a) / (v.b - v.a);
        if (l >= v.d) w = 0;
        else if (l > v.c) w = Math.min(w, (v.d - l) / (v.d - v.c));
        lut[l] = w;
      }

      const out = ctx.createImageData(W, H);
      const o = out.data;
      const { skin, ink, lum } = px;
      for (let i = 0, p = 0; i < lum.length; i++, p += 4) {
        const w = lut[lum[i]];
        o[p] = skin[p] + (ink[p] - skin[p]) * w;
        o[p + 1] = skin[p + 1] + (ink[p + 1] - skin[p + 1]) * w;
        o[p + 2] = skin[p + 2] + (ink[p + 2] - skin[p + 2]) * w;
        o[p + 3] = 255;
      }
      ctx.putImageData(out, 0, 0);
    });
    return () => cancelAnimationFrame(rafRef.current);
  }, [v, canvasReady]);

  const pct = (x: number) => `${(x / 255) * 100}%`;

  const toValue = (e: React.PointerEvent): number => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    return Math.round(Math.max(0, Math.min(255, ((e.clientX - rect.left) / rect.width) * 255)));
  };

  const makeHandleProps = (onMove: (x: number) => void) => ({
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
      if (!(e.currentTarget as HTMLDivElement).hasPointerCapture(e.pointerId)) return;
      onMove(toValue(e));
    },
    onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
    },
  });

  const handles = [
    { id: 'A', value: v.a, props: makeHandleProps((x) => setV((p) => ({ ...p, a: Math.min(x, p.b) }))) },
    { id: 'B', value: v.b, props: makeHandleProps((x) => setV((p) => ({ ...p, b: Math.max(p.a, Math.min(x, p.c)) }))) },
    { id: 'C', value: v.c, props: makeHandleProps((x) => setV((p) => ({ ...p, c: Math.max(p.b, Math.min(x, p.d)) }))) },
    { id: 'D', value: v.d, props: makeHandleProps((x) => setV((p) => ({ ...p, d: Math.max(p.c, x) }))) },
  ];

  // Ink visibility strip: orange opacity ramps 0→1 over A..B and 1→0 over C..D.
  const inkGradient = `linear-gradient(to right,
    rgba(241,154,62,0) 0%,
    rgba(241,154,62,0) ${pct(v.a)},
    rgba(241,154,62,1) ${pct(v.b)},
    rgba(241,154,62,1) ${pct(v.c)},
    rgba(241,154,62,0) ${pct(v.d)},
    rgba(241,154,62,0) 100%)`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#232329] p-5 sm:p-6">
      {/* Header row, styled after the editor's BLEND panel */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#fafafa]">Blend</p>
          <p className="text-[10px] uppercase tracking-wider text-[#71717a]">
            Underlying layer — drag the handles, the photo reacts
          </p>
        </div>
        <button
          type="button"
          onClick={() => setV(DEFAULTS)}
          disabled={isDefault}
          className="rounded-md border border-white/10 bg-[#1b1b1f] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#f19a3e] transition-colors hover:bg-[#2a2a31] disabled:opacity-40"
        >
          Reset to Auto
        </button>
      </div>

      {/* Live photo — a real inkPEEK preview driven by the handles below */}
      <div className="relative mb-5 max-w-md mx-auto overflow-hidden rounded-xl border border-white/10">
        {/* SSR / no-JS fallback, replaced once the canvas is running */}
        {!canvasReady && (
          <img
            src={INK_SRC}
            alt="inkPEEK tattoo preview on a shoulder used by the interactive blend demo"
            className="block w-full"
          />
        )}
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className={`block w-full ${canvasReady ? '' : 'hidden'}`}
          aria-label="Live tattoo preview that reacts to the blend handles"
        />
      </div>

      {/* Skin luminance scale */}
      <div className="mb-1 flex justify-between text-[10px] uppercase tracking-wider text-[#71717a]">
        <span>◂ Dark skin</span>
        <span>Skin luminance</span>
        <span>Bright sheen ▸</span>
      </div>

      {/* Track: luminance gradient + handles */}
      <div ref={trackRef} className="relative mx-1 h-8 select-none touch-none">
        <div
          className="absolute top-1/2 left-0 right-0 h-2.5 -translate-y-1/2 rounded-full border border-white/10"
          style={{ background: 'linear-gradient(to right, #101013, #f4ede6)' }}
        />
        {handles.map(({ id, value, props }) => (
          <div
            key={id}
            {...props}
            title={`${id}: ${value}`}
            className="absolute top-1/2 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-[#f19a3e] bg-[#1b1b1f] shadow-md active:cursor-grabbing"
            style={{ left: pct(value) }}
          />
        ))}
      </div>

      {/* Live handle values */}
      <div className="mt-1 flex justify-between px-1 text-[11px] tabular-nums text-[#71717a]">
        {handles.map(({ id, value }) => (
          <span key={id}>
            <span className="font-bold text-[#f19a3e]">{id}</span> {value}
          </span>
        ))}
      </div>

      {/* Resulting ink visibility */}
      <div className="mt-5">
        <p className="mb-1 text-[10px] uppercase tracking-wider text-[#71717a]">
          Resulting ink visibility on that skin
        </p>
        <div className="relative mx-1 h-4 overflow-hidden rounded-full border border-white/10 bg-[#1b1b1f]">
          <div className="absolute inset-0" style={{ background: inkGradient }} />
        </div>
        <div className="mt-1.5 flex justify-between px-1 text-[10px] text-[#71717a]">
          <span>{v.b > 0 ? 'hidden → fades in' : 'full ink from the darkest skin'}</span>
          <span>{v.c < 255 ? 'fades out under sheen' : 'never fades'}</span>
        </div>
      </div>
    </div>
  );
}
