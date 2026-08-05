import type { Metadata } from 'next';

// The upload page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'Tattoo Preview Tool — Upload Your Design | inkPEEK',
  description:
    'Start your free tattoo preview — upload a tattoo design, add a photo of your body, and see how the tattoo looks on your skin before you commit. No sign-up required.',
  alternates: { canonical: '/upload' },
  openGraph: {
    title: 'Tattoo Preview Tool — Upload Your Design | inkPEEK',
    description:
      'Upload a design and a photo of your body to preview your tattoo before you commit. Free, no sign-up.',
    url: '/upload',
    type: 'website',
  },
};

export default function UploadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
