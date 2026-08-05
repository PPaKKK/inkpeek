import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { PREVIEW_SPOTS, PREVIEW_SPOT_SLUGS } from '@/lib/preview-spots';
import { ChevronLeft, ArrowRight, Ruler, MessageSquareText, ArrowLeftRight, Contrast } from 'lucide-react';
import { PREVIEW_GUIDES } from '@/lib/preview-spots';
import { Reveal, RevealGroup } from '@/components/Reveal';

const GUIDE_ICONS = { ruler: Ruler, message: MessageSquareText, compare: ArrowLeftRight, blend: Contrast } as const;

export const metadata: Metadata = {
  title: 'Tattoo Preview by Body Part — Forearm, Shoulder, Back, Thigh | inkPEEK',
  description:
    'Preview a tattoo on your own body, placement by placement — forearm, shoulder, back, or thigh. Photo tips, pain notes, and real preview examples for each spot. Free, no sign-up.',
  alternates: { canonical: '/preview' },
  openGraph: {
    title: 'Tattoo Preview by Body Part | inkPEEK',
    description:
      'Preview a tattoo on your own body, placement by placement — forearm, shoulder, back, or thigh.',
    url: '/preview',
    type: 'website',
  },
};

export default function PreviewHubPage() {
  const spots = PREVIEW_SPOT_SLUGS.map((slug) => PREVIEW_SPOTS[slug]);

  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-[#fafafa]">
          <LogoMark />ink<span className="text-[#f19a3e]">PEEK</span>
        </Link>
        <Link
          href="/"
          className="flex items-center gap-1 text-sm text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
        >
          <ChevronLeft size={16} />
          Back
        </Link>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f19a3e]">
            Tattoo preview
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[#fafafa]">
            Preview a tattoo, placement by placement
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed">
            The same design reads completely differently on a forearm than on a
            back. Pick the placement you&apos;re considering — each page has a real
            preview example, photo tips for that spot, and what to know before you
            commit. Or jump straight into the tool.
          </p>
          <Link
            href="/upload"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#f19a3e] px-6 py-3 text-sm font-bold text-[#053c5e] transition-colors hover:bg-[#e8882a]"
          >
            Start a preview now
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Spot cards */}
        <RevealGroup
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          childClassName="grid"
          stagger={80}
        >
          {spots.map((spot) => (
            <Link
              key={spot.slug}
              href={`/preview/${spot.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#232329] transition-colors hover:border-white/25"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={spot.image}
                  alt={spot.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h2 className="mb-1 font-bold text-[#fafafa]">{spot.name}</h2>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">
                  Pain: {spot.pain.level} · Photo tips &amp; FAQ
                </p>
              </div>
            </Link>
          ))}
        </RevealGroup>

        {/* Guides for using the tool */}
        <div className="mt-16">
          <Reveal>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#f19a3e]">
              Guides for your preview
            </h2>
          </Reveal>
          <RevealGroup
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            childClassName="grid"
            stagger={80}
          >
            {PREVIEW_GUIDES.map((guide) => {
              const Icon = GUIDE_ICONS[guide.icon];
              return (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-[#232329] p-6 transition-colors hover:border-white/25"
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#f19a3e]/15 text-[#f19a3e]">
                    <Icon size={22} />
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-[#fafafa]">
                    {guide.title}
                  </h3>
                  <p className="flex-1 text-sm text-[#a1a1aa] leading-relaxed">
                    {guide.blurb}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#f19a3e]">
                    Read guide
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              );
            })}
          </RevealGroup>
        </div>
      </main>
    </div>
  );
}
