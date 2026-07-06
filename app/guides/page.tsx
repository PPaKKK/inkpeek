import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { ChevronLeft, ArrowRight, Droplets, Activity, Eraser, Wallet } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tattoo Guides — inkPEEK',
  description:
    'Practical tattoo guides — aftercare, pain by body part, and more — to help you prepare for a tattoo and look after it for life.',
};

const GUIDES = [
  {
    href: '/guides/tattoo-aftercare',
    icon: Droplets,
    title: 'Tattoo Aftercare',
    blurb:
      'How to clean, moisturize, and protect a new tattoo through every healing stage — plus the warning signs of infection.',
  },
  {
    href: '/guides/tattoo-pain',
    icon: Activity,
    title: 'Tattoo Pain by Body Part',
    blurb:
      'What makes some spots hurt more, a relative pain chart from least to most painful, and tips to make your session easier.',
  },
  {
    href: '/guides/tattoo-removal-coverup',
    icon: Eraser,
    title: 'Tattoo Removal & Cover-up',
    blurb:
      'How laser removal and cover-ups work, what each can and can’t do, and how to choose between them if you change your mind.',
  },
  {
    href: '/guides/tattoo-cost',
    icon: Wallet,
    title: 'How Much Does a Tattoo Cost?',
    blurb:
      'What really sets the price — size, detail, color, placement, and how artists charge — plus how to get an accurate quote.',
  },
];

export default function GuidesPage() {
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
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[#fafafa]">Tattoo Guides</h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            Practical, honest guides to help you prepare for a tattoo and care for it once
            it&apos;s done — so you can commit with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {GUIDES.map((guide) => {
            const Icon = guide.icon;
            return (
              <Link
                key={guide.href}
                href={guide.href}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#202025] p-6 transition-colors hover:border-white/25"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#f19a3e]/15 text-[#f19a3e]">
                  <Icon size={22} />
                </span>
                <h2 className="mb-2 text-lg font-bold text-[#fafafa]">{guide.title}</h2>
                <p className="flex-1 text-sm text-[#a1a1aa] leading-relaxed">{guide.blurb}</p>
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
        </div>
      </main>
    </div>
  );
}
