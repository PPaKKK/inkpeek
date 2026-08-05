import type { Metadata } from 'next';

// Mid-flow tool screen — reachable by crawlers (no robots block) but kept out
// of the index. Users should land on /upload, the start of the flow.
export const metadata: Metadata = {
  title: 'Upload a Body Photo — inkPEEK',
  robots: { index: false, follow: true },
};

export default function BodyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
