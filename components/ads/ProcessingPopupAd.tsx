'use client';

import { useEffect, useRef } from 'react';

export function ProcessingPopupAd({ message = 'Processing your image...' }: { message?: string }) {
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    const el = insRef.current;
    if (!el || el.offsetWidth === 0) return;
    try {
      // @ts-expect-error adsbygoogle global
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {}
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#053c5e]/80 backdrop-blur-sm">
      <div className="bg-[#053c5e] border border-[#0d5a8a] rounded-2xl p-8 flex flex-col items-center gap-6 max-w-sm w-full mx-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-[#f19a3e] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-[#7ab0c8]">{message}</p>
        </div>
        <div className="w-full">
          <p className="text-xs text-[#3d7a9a] text-center mb-2">Advertisement</p>
          <ins
            ref={insRef}
            className="adsbygoogle"
            style={{ display: 'block', width: '300px', height: '250px', maxWidth: '100%' }}
            data-ad-client="ca-pub-6214034802157285"
            data-ad-slot="XXXXXXXXXX"
            data-ad-format="rectangle"
          />
        </div>
      </div>
    </div>
  );
}
