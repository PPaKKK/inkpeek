'use client';

import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export function HeroMockup() {
  // Divider position as a percentage (0 = all "after", 100 = all "before").
  const [pos, setPos] = useState(50);
  const areaRef = useRef<HTMLDivElement>(null);

  // Attach native listeners directly to the slider element. Native, non-passive
  // touch listeners on the element fire reliably on iOS Safari — unlike React's
  // delegated (passive, root-level) touch handlers.
  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;

    const apply = (clientX: number) => {
      const rect = el.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setPos(Math.max(0, Math.min(100, pct)));
    };

    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) {
        apply(t.clientX);
        e.preventDefault();
      }
    };

    let dragging = false;
    const onMouseDown = (e: MouseEvent) => {
      dragging = true;
      apply(e.clientX);
    };
    const onMouseMove = (e: MouseEvent) => {
      if (dragging) apply(e.clientX);
    };
    const onMouseUp = () => {
      dragging = false;
    };

    el.addEventListener('touchstart', onTouch, { passive: false });
    el.addEventListener('touchmove', onTouch, { passive: false });
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      el.removeEventListener('touchstart', onTouch);
      el.removeEventListener('touchmove', onTouch);
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  return (
    <div className="relative isolate mt-4 w-full max-w-[480px]">
      {/* ambient glow */}
      <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-[#f19a3e]/10 blur-3xl" />
      <div className="absolute -bottom-14 right-0 h-44 w-44 rounded-full bg-white/5 blur-3xl" />

      {/* window card */}
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#202025] shadow-[0_28px_90px_rgba(0,0,0,0.55)]">
        {/* dark glass header */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between border-b border-white/10 bg-white/5 px-5 py-4 backdrop-blur-md">
          <div className="text-left">
            <p className="text-[0.62rem] uppercase tracking-[0.3em] text-[#a1a1aa]">
              Session View
            </p>
            <p className="mt-1 text-lg font-bold uppercase tracking-[-0.05em] text-[#fafafa]">
              Result
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f19a3e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
        </div>

        {/* image area — aspect-[4/5] like the reference; top padding clears the header */}
        <div className="aspect-[4/5] w-full p-3 pt-[72px]">
          <div
            ref={areaRef}
            className="relative h-full w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-[18px] bg-[#161619] [-webkit-touch-callout:none]"
          >
            {/* AFTER — base layer (right side) */}
            <img
              src="/after.png"
              alt="With the tattoo applied"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            {/* BEFORE — top layer, clipped to the left of the divider */}
            <img
              src="/before.png"
              alt="Before the tattoo"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            />

            {/* labels */}
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              Before
            </span>
            <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#f19a3e]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#053c5e]">
              After
            </span>

            {/* divider line */}
            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-white/85"
              style={{ left: `${pos}%` }}
            />
            {/* drag handle */}
            <div
              className="pointer-events-none absolute top-1/2 z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1a1a1a] shadow-lg"
              style={{ left: `${pos}%` }}
            >
              <MoveHorizontal size={16} strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>

      {/* ORIGINAL design inset — front, bottom-left */}
      <div className="absolute -bottom-8 -left-6 hidden w-40 rounded-2xl border border-white/10 bg-[#232329] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)] md:block">
        <p className="px-1 text-[0.58rem] uppercase tracking-[0.3em] text-[#a1a1aa]">
          Original
        </p>
        <div className="mt-2 overflow-hidden rounded-xl border border-white/10">
          <img
            src="/front.jpeg"
            alt="Original tattoo design"
            className="aspect-square w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
