import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Footer } from '@/components/Footer';
import { AdSense } from '@/components/AdSense';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'inkPEEK — Try Before You Ink',
  description: 'See how your tattoo looks on your body before getting inked. Upload your design and a photo to preview realistic tattoo placement.',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'inkPEEK — Try Before You Ink',
    description: 'Preview tattoos on your body in seconds. No sign-up required.',
    url: '/',
    siteName: 'inkPEEK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'inkPEEK — Try Before You Ink',
    description: 'Preview tattoos on your body in seconds. No sign-up required.',
  },
  verification: {
    google: [
      'PWloXIo4Y961SLcTMroEC9JpiAwEyop71-ooPlcDQ8E',
      'G3OIjrHNuT5V7gfPVxDqjpyKBCh5_XJyi-M7r-LAJL4',
    ],
  },
  other: {
    'google-adsense-account': 'ca-pub-6214034802157285',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${jetbrainsMono.variable}`}>
      <body className="min-h-full flex flex-col bg-[#f4f4f5] text-[#1a1a1a]">
        {children}
        <Footer />
        <AdSense />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
