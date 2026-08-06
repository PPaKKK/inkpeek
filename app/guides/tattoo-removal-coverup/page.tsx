import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { JsonLd, articleJsonLd, faqJsonLd } from '@/components/JsonLd';
import { RevealGroup } from '@/components/Reveal';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  AlertTriangle,
  Zap,
  Paintbrush,
  Eraser,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tattoo Removal & Cover-up: Your Options Explained — inkPEEK',
  description:
    'An honest guide to fixing a tattoo you regret — how laser removal and cover-ups work, what each can and can’t do, and how to choose between them.',
  alternates: { canonical: '/guides/tattoo-removal-coverup' },
  openGraph: {
    title: 'Tattoo Removal & Cover-up: Your Options Explained — inkPEEK',
    description:
      'How laser removal and cover-ups work, what each can and can’t do, and how to choose between them.',
    url: '/guides/tattoo-removal-coverup',
    type: 'article',
  },
};

const SECTIONS = [
  { id: 'options', nav: 'Your options' },
  { id: 'laser', nav: 'Laser removal' },
  { id: 'coverup', nav: 'Cover-up' },
  { id: 'fade-first', nav: 'Fade first' },
  { id: 'choose', nav: 'Which is right' },
  { id: 'faq', nav: 'FAQ' },
];

const SECTION_BOX = 'scroll-mt-24 rounded-2xl border border-white/10 bg-[#202025] p-6';

const OPTIONS = [
  {
    icon: Zap,
    tint: '#e8f2ff',
    fg: '#2291ff',
    title: 'Laser removal',
    body: 'Breaks the ink down so your body clears it — the only way to truly erase a tattoo.',
  },
  {
    icon: Paintbrush,
    tint: '#f1ebfe',
    fg: '#7c3aed',
    title: 'Cover-up',
    body: 'A new, usually larger and darker design tattooed over the old one to hide it.',
  },
  {
    icon: Eraser,
    tint: '#ecfdf3',
    fg: '#16a34a',
    title: 'Fade, then cover',
    body: 'A few laser sessions lighten the old ink first, giving the cover-up far more freedom.',
  },
];

const LASER = [
  {
    title: 'How it works',
    body: 'Laser pulses shatter the ink into tiny particles, and your immune system gradually clears them away.',
  },
  {
    title: 'It takes many sessions',
    body: 'Almost always several to many appointments, spaced weeks apart so the skin can heal between them.',
  },
  {
    title: 'What it feels like',
    body: 'Often compared to the tattoo itself or worse — many describe it like a snapping rubber band.',
  },
  {
    title: 'What’s harder to remove',
    body: 'Black responds best; greens, light blues, and yellows are stubborn. Older, faded tattoos clear more easily than fresh, dense ones.',
  },
];

const COVERUP = [
  {
    title: 'Darker and bigger',
    body: 'The new piece usually has to be larger and darker than the original — you can’t hide dark ink under a light design.',
  },
  {
    title: 'Easiest to cover',
    body: 'Lighter, smaller, or already-faded tattoos give an artist the most room to work.',
  },
  {
    title: 'Hardest to cover',
    body: 'Dense black, heavily saturated, or large pieces limit what a cover-up can realistically do.',
  },
  {
    title: 'Find a specialist',
    body: 'Cover-ups are their own craft — look for an artist who specializes in them and ask to see healed examples.',
  },
];

const FAQ = [
  {
    q: 'Can any tattoo be fully removed?',
    a: 'Most tattoos can fade significantly, but complete removal isn’t guaranteed — some colors and inks are stubborn, and results depend on your skin too.',
  },
  {
    q: 'How many laser sessions will I need?',
    a: 'It varies widely with the ink, color, age of the tattoo, and your skin. It’s commonly many sessions, spaced weeks apart.',
  },
  {
    q: 'Does removal or a cover-up hurt?',
    a: 'Yes. Laser is often compared to the tattoo itself or worse, and a cover-up is a full new tattoo on top of the old one.',
  },
  {
    q: 'Can I cover a dark tattoo with a light design?',
    a: 'Generally no. Cover-ups go darker and bigger — or you fade the old ink with a few laser sessions first.',
  },
];

const CHOOSE = [
  ['Erase it completely', 'Laser removal'],
  ['Replace it with new art', 'Cover-up'],
  ['Cover a dark or dense tattoo', 'Fade first, then cover-up'],
  ['Just soften a regret', 'Partial fading'],
];

export default function TattooRemovalCoverupPage() {
  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <JsonLd
        data={articleJsonLd({
          path: '/guides/tattoo-removal-coverup',
          headline: 'Tattoo Removal & Cover-up: Your Options Explained',
          description:
            'An honest guide to fixing a tattoo you regret — how laser removal and cover-ups work, what each can and can’t do, and how to choose between them.',
          datePublished: '2026-06-22',
          dateModified: '2026-08-05',
        })}
      />
      <JsonLd data={faqJsonLd(FAQ)} />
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
        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f19a3e]">
            Guide
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[#fafafa]">
            Tattoo Removal &amp; Cover-up: Your Options
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            Changed your mind about a tattoo? You&apos;re not stuck with it — but every fix
            is slower, pricier, and more painful than getting it right the first time.
            Here&apos;s an honest look at what&apos;s actually possible.
          </p>
          <p className="mt-3 text-sm text-[#71717a]">Published June 22, 2026 · Updated August 5, 2026</p>
        </div>

        {/* Disclaimer */}
        <div className="mb-12 flex gap-3 rounded-xl border border-[#f19a3e]/30 bg-[#f19a3e]/10 p-4">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#f19a3e]" />
          <p className="text-sm text-[#d4d4d8]">
            Results vary widely with your ink, skin, and the tattoo itself. Consult a
            qualified laser technician, dermatologist, or tattoo artist before deciding —
            this guide is general information, not medical or professional advice.
          </p>
        </div>

        {/* Anchor navigation */}
        <nav className="mb-14 flex gap-2 overflow-x-auto whitespace-nowrap py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 rounded-full border border-white/10 bg-[#232329] px-4 py-2 text-sm text-[#a1a1aa] hover:text-[#fafafa] hover:border-white/25 transition-colors"
            >
              {s.nav}
            </a>
          ))}
        </nav>

        <RevealGroup className="flex flex-col gap-10 text-[#a1a1aa] leading-relaxed">
          {/* 1. Options */}
          <section id="options" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Your three options</h2>
            <p className="mb-6">
              If you regret a tattoo, it comes down to three paths — erase it, draw over it,
              or a bit of both.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {OPTIONS.map((opt) => {
                const Icon = opt.icon;
                return (
                  <div
                    key={opt.title}
                    className="rounded-xl border border-white/10 bg-[#232329] p-5"
                  >
                    <span
                      className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg"
                      style={{ backgroundColor: opt.tint, color: opt.fg }}
                    >
                      <Icon size={18} />
                    </span>
                    <h3 className="mb-1 font-semibold text-[#fafafa]">{opt.title}</h3>
                    <p className="text-sm text-[#a1a1aa]">{opt.body}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. Laser removal */}
          <section id="laser" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Laser removal</h2>
            <p className="mb-6">
              Laser is the only way to genuinely erase a tattoo rather than hide it — but
              it&apos;s a commitment of time, money, and patience.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LASER.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{item.title}</h3>
                  <p className="text-sm text-[#a1a1aa]">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm">
              Possible side effects include temporary blistering, scabbing, and changes in
              skin tone. Scarring is uncommon with a skilled technician but never zero.
            </p>
          </section>

          {/* 3. Cover-up */}
          <section id="coverup" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Cover-up</h2>
            <p className="mb-6">
              A cover-up tattoos a new design over the old one. It&apos;s faster than removal,
              but what&apos;s possible depends heavily on the tattoo you already have.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COVERUP.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{item.title}</h3>
                  <p className="text-sm text-[#a1a1aa]">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Fade first */}
          <section id="fade-first" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              Fading first: the middle path
            </h2>
            <p>
              You don&apos;t have to choose one or the other. A few laser sessions can lighten
              a stubborn tattoo just enough that an artist can cover it with far more freedom —
              a smaller, lighter, more detailed design instead of a big dark patch. It&apos;s
              less painful and costly than full removal, and opens up more options than a
              straight cover-up.
            </p>
          </section>

          {/* 5. Which is right */}
          <section id="choose" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Which is right for you</h2>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-[#232329] text-[#fafafa]">
                    <th className="px-4 py-3 font-semibold">Your goal</th>
                    <th className="px-4 py-3 font-semibold">Best option</th>
                  </tr>
                </thead>
                <tbody>
                  {CHOOSE.map(([goal, option]) => (
                    <tr key={goal} className="border-t border-white/10 text-[#a1a1aa]">
                      <td className="px-4 py-3">{goal}</td>
                      <td className="px-4 py-3 font-medium text-[#fafafa]">{option}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-sm">
              Whichever path you take, weigh the time (months to years), the total cost
              (it adds up across sessions), the pain, and the fact that no fix is guaranteed
              to be perfect.
            </p>
          </section>

          {/* 6. FAQ */}
          <section id="faq" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              Frequently asked questions
            </h2>
            <div className="flex flex-col gap-3">
              {FAQ.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <div className="mb-1.5 flex items-center gap-2.5">
                    <HelpCircle size={18} className="shrink-0 text-[#f19a3e]" />
                    <h3 className="font-semibold text-[#fafafa]">{item.q}</h3>
                  </div>
                  <p className="text-sm text-[#a1a1aa]">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className={`${SECTION_BOX} text-center`}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-3">
              The best fix is the one you never need
            </h2>
            <p className="mb-6 mx-auto max-w-xl text-[#a1a1aa]">
              Removal and cover-ups are costly, slow, and painful. The cheapest path by far is
              getting it right the first time. Before you commit, preview your design on a
              photo of your own body with inkPEEK.
            </p>
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f19a3e] px-8 py-3.5 text-sm font-bold text-[#053c5e] transition-colors hover:bg-[#e8882a]"
            >
              Try inkPEEK free
              <ArrowRight size={18} />
            </Link>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Why preview first
                <ChevronRight size={14} />
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                All guides
                <ChevronRight size={14} />
              </Link>
            </div>
          </section>
        </RevealGroup>
      </main>
    </div>
  );
}
