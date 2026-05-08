'use client';

import { useEffect, useRef } from 'react';

export function LeftSidebarAd() {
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
    <div className="h-full flex items-center justify-center px-2 border-r border-[#222]">
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '160px', height: '600px' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="vertical"
      />
    </div>
  );
}
