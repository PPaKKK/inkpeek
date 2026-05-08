'use client';

import { useEffect, useRef } from 'react';

export function BottomBannerAd() {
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
    <div className="w-full flex justify-center py-2 border-t border-[#222]">
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '728px', height: '90px', maxWidth: '100%' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="horizontal"
      />
    </div>
  );
}
