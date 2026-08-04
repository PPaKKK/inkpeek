'use client';

import { useRef } from 'react';

// Single track (0..255) with 4 handles [A, B, C, D].
//
// 0 ──[A]─[B]──────────────[C]─[D]── 255
//      shadow fade          highlight fade
//
// B~C: opaque band (accent). 0~A / D~255: transparent.
export function BlendIfSlider({
  shadowFadeStart,
  shadowFadeEnd,
  highlightFadeStart,
  highlightFadeEnd,
  onChange,
}: {
  shadowFadeStart: number;    // A
  shadowFadeEnd: number;      // B
  highlightFadeStart: number; // C
  highlightFadeEnd: number;   // D
  onChange: (a: number, b: number, c: number, d: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const pct = (v: number) => `${(v / 255) * 100}%`;

  const toValue = (e: React.PointerEvent): number => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    return Math.round(Math.max(0, Math.min(255, ((e.clientX - rect.left) / rect.width) * 255)));
  };

  const makeHandleProps = (onMove: (v: number) => void) => ({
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
    {
      id: 'A',
      value: shadowFadeStart,
      props: makeHandleProps((v) =>
        onChange(Math.min(v, shadowFadeEnd), shadowFadeEnd, highlightFadeStart, highlightFadeEnd),
      ),
    },
    {
      id: 'B',
      value: shadowFadeEnd,
      props: makeHandleProps((v) =>
        onChange(
          shadowFadeStart,
          Math.max(shadowFadeStart, Math.min(v, highlightFadeStart)),
          highlightFadeStart,
          highlightFadeEnd,
        ),
      ),
    },
    {
      id: 'C',
      value: highlightFadeStart,
      props: makeHandleProps((v) =>
        onChange(
          shadowFadeStart,
          shadowFadeEnd,
          Math.max(shadowFadeEnd, Math.min(v, highlightFadeEnd)),
          highlightFadeEnd,
        ),
      ),
    },
    {
      id: 'D',
      value: highlightFadeEnd,
      props: makeHandleProps((v) =>
        onChange(shadowFadeStart, shadowFadeEnd, highlightFadeStart, Math.max(highlightFadeStart, v)),
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-1.5">
      <div ref={trackRef} className="relative h-6 mx-1 select-none touch-none">
        {/* base track */}
        <div className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 rounded-full bg-white/15" />

        {/* opaque band B~C */}
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#f19a3e]"
          style={{
            left: pct(shadowFadeEnd),
            width: `${Math.max(0, ((highlightFadeStart - shadowFadeEnd) / 255) * 100)}%`,
          }}
        />

        {/* 4 handles */}
        {handles.map(({ id, value, props }) => (
          <div
            key={id}
            {...props}
            title={`${id}: ${value}`}
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-[#f19a3e] bg-[#1b1b1f] shadow-md active:cursor-grabbing"
            style={{ left: pct(value) }}
          />
        ))}
      </div>

      {/* live handle values */}
      <div className="flex justify-between px-1 text-[10px] tabular-nums text-[#71717a]">
        {handles.map(({ id, value }) => (
          <span key={id}>
            <span className="text-[#a1a1aa]">{id}</span> {value}
          </span>
        ))}
      </div>
    </div>
  );
}
