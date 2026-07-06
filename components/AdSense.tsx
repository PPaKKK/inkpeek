'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';

const AD_CLIENT = 'ca-pub-6214034802157285';

// Load the AdSense loader ONLY on content pages. Everything else is excluded on
// purpose — tool screens (/upload, /body, /editor), legal/utility pages
// (/privacy, /terms, /contact), and 404s (any path not matched below). This is
// an allow-list, so unknown paths (404) never get the script.
//
// To let a page serve ads later, add it here (e.g. after adding real content to
// /upload, return true for it).
function adsAllowed(pathname: string): boolean {
  if (pathname === '/' || pathname === '/about') return true;
  return pathname.startsWith('/guides') || pathname.startsWith('/tattoo-styles');
}

export function AdSense() {
  const pathname = usePathname();
  if (!adsAllowed(pathname)) return null;

  return (
    <Script
      id="adsbygoogle-init"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`}
    />
  );
}
