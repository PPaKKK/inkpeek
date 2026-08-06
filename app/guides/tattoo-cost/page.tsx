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
  Ruler,
  Sparkles,
  Palette,
  MapPin,
  Award,
  Building2,
  Layers,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'How Much Does a Tattoo Cost? What Actually Sets the Price — inkPEEK',
  description:
    'A tattoo cost guide that explains what really determines the price — size, detail, color, placement, and how artists charge — plus how to get an accurate quote.',
  alternates: { canonical: '/guides/tattoo-cost' },
  openGraph: {
    title: 'How Much Does a Tattoo Cost? What Actually Sets the Price — inkPEEK',
    description:
      'What really determines the price — size, detail, color, placement, and how artists charge — plus how to get an accurate quote.',
    url: '/guides/tattoo-cost',
    type: 'article',
  },
};

const SECTIONS = [
  { id: 'factors', nav: 'What sets the price' },
  { id: 'charging', nav: 'How artists charge' },
  { id: 'extras', nav: 'Extra costs' },
  { id: 'quote', nav: 'Getting a quote' },
  { id: 'cheap', nav: 'Why not cheapest' },
  { id: 'faq', nav: 'FAQ' },
];

const SECTION_BOX = 'scroll-mt-24 rounded-2xl border border-white/10 bg-[#202025] p-6';

const FACTORS = [
  {
    icon: Ruler,
    tint: '#e8f2ff',
    fg: '#2291ff',
    title: 'Size',
    body: 'Bigger means more ink and more time — the most intuitive factor of all.',
  },
  {
    icon: Sparkles,
    tint: '#f1ebfe',
    fg: '#7c3aed',
    title: 'Detail & intricacy',
    body: 'Fine lines, complex patterns, and realism take far longer — a small piece can still be pricey.',
  },
  {
    icon: Palette,
    tint: '#fff8ef',
    fg: '#d97706',
    title: 'Color vs black & grey',
    body: 'Color work uses more inks and extra passes, so it usually costs more than black and grey.',
  },
  {
    icon: MapPin,
    tint: '#ecfdf3',
    fg: '#16a34a',
    title: 'Placement',
    body: 'Curved or awkward spots (ribs, hands, feet) can take more time to tattoo well.',
  },
  {
    icon: Award,
    tint: '#fee2e2',
    fg: '#dc2626',
    title: 'Artist experience',
    body: 'Established, in-demand artists charge more — you’re paying for skill and reputation.',
  },
  {
    icon: Building2,
    tint: '#e8f2ff',
    fg: '#0ea5e9',
    title: 'Studio & location',
    body: 'Big cities and high-rent areas tend to push prices up across the board.',
  },
  {
    icon: Layers,
    tint: '#f1ebfe',
    fg: '#8b5cf6',
    title: 'Workload',
    body: 'Heavy shading and longer chair time both add to the final cost.',
  },
];

const EXTRAS = [
  {
    title: 'Shop minimum',
    body: 'Even a tiny tattoo has a minimum charge — small doesn’t always mean cheap.',
  },
  {
    title: 'Design fee',
    body: 'Custom artwork may carry a separate fee for the time spent drawing it.',
  },
  {
    title: 'Touch-ups',
    body: 'Some shops include touch-ups for free; others charge — ask in advance.',
  },
  {
    title: 'Tipping',
    body: 'Whether (and how much) to tip varies by country and culture.',
  },
];

const QUOTE_TIPS = [
  'Bring reference images so the artist understands the look you want.',
  'Be specific about size and placement — it makes the quote far more accurate.',
  'Share your budget honestly; an artist can adjust size or detail to fit.',
  'Compare studios on portfolio, hygiene, and reviews — not just price.',
];

const FAQ = [
  {
    q: 'Is a small tattoo always cheap?',
    a: 'No. Most shops have a minimum charge, so even a tiny piece costs a set amount — and a small but highly detailed design can still be expensive.',
  },
  {
    q: 'Hourly or per-piece — which is better?',
    a: 'Large, complex work is often easier to predict per-piece, while small jobs are usually hourly or hit the shop minimum. It depends on the artist.',
  },
  {
    q: 'Can I haggle on price?',
    a: 'It’s not recommended — skill and hygiene matter more than price. Instead, state your budget and let the artist adjust the size or detail.',
  },
  {
    q: 'Do I pay for touch-ups?',
    a: 'It depends on the shop’s policy. Some include them, some charge — confirm before you book.',
  },
];

export default function TattooCostPage() {
  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <JsonLd
        data={articleJsonLd({
          path: '/guides/tattoo-cost',
          headline: 'How Much Does a Tattoo Cost? What Actually Sets the Price',
          description:
            'A tattoo cost guide that explains what really determines the price — size, detail, color, placement, and how artists charge — plus how to get an accurate quote.',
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
            How Much Does a Tattoo Cost?
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            There&apos;s no single answer — price swings with your country, region, artist,
            and the moment. So instead of throwing out numbers, this guide explains what
            actually pushes the price up or down, so you can judge any quote for yourself.
          </p>
          <p className="mt-3 text-sm text-[#71717a]">Published June 22, 2026 · Updated August 5, 2026</p>
        </div>

        {/* Disclaimer */}
        <div className="mb-12 flex gap-3 rounded-xl border border-[#f19a3e]/30 bg-[#f19a3e]/10 p-4">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#f19a3e]" />
          <p className="text-sm text-[#d4d4d8]">
            Exact prices vary widely by region and artist. For a real number, the most
            reliable step is to consult the artist you actually want to work with.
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
          {/* 1. Factors */}
          <section id="factors" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              What determines the price
            </h2>
            <p className="mb-6">
              A handful of factors drive the cost of any tattoo. Understand these and any
              quote starts to make sense.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FACTORS.map((factor) => {
                const Icon = factor.icon;
                return (
                  <div
                    key={factor.title}
                    className="rounded-xl border border-white/10 bg-[#232329] p-5"
                  >
                    <div className="mb-2 flex items-center gap-2.5">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-lg"
                        style={{ backgroundColor: factor.tint, color: factor.fg }}
                      >
                        <Icon size={18} />
                      </span>
                      <h3 className="font-semibold text-[#fafafa]">{factor.title}</h3>
                    </div>
                    <p className="text-sm text-[#a1a1aa]">{factor.body}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. How artists charge */}
          <section id="charging" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">How artists charge</h2>
            <p className="mb-6">
              Pricing usually follows one of two models — ask which one an artist uses up
              front.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#232329] p-5">
                <h3 className="mb-1 font-semibold text-[#fafafa]">Hourly</h3>
                <p className="text-sm text-[#a1a1aa]">
                  You&apos;re billed for the time in the chair. Common for smaller pieces or
                  work that may change as it goes.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#232329] p-5">
                <h3 className="mb-1 font-semibold text-[#fafafa]">Per-piece (flat)</h3>
                <p className="text-sm text-[#a1a1aa]">
                  One set price for the whole design. Large or complex pieces are often
                  quoted this way because it&apos;s easier to predict.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Extra costs */}
          <section id="extras" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              Costs that may not be included
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXTRAS.map((item) => (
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

          {/* 4. Getting an accurate quote */}
          <section id="quote" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              How to get an accurate quote
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QUOTE_TIPS.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#232329] p-4 text-sm text-[#a1a1aa]"
                >
                  <span className="mt-0.5 shrink-0 text-[#16a34a]">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          {/* 5. Why not cheapest */}
          <section id="cheap" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              Why cheapest isn&apos;t the goal
            </h2>
            <p className="mb-4">
              The most expensive tattoo is the wrong one. Choosing purely on price can mean
              questionable hygiene or skill — and if you&apos;re unhappy, the cost of a
              redo, cover-up, or laser removal makes it far pricier in the end.
            </p>
            <p>
              Getting it right the first time is the cheapest path of all. See just how much
              hassle a fix can be in our{' '}
              <Link
                href="/guides/tattoo-removal-coverup"
                className="text-[#f19a3e] hover:underline"
              >
                removal &amp; cover-up guide
              </Link>
              .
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
              Size, detail, placement — preview them first
            </h2>
            <p className="mb-6 mx-auto max-w-xl text-[#a1a1aa]">
              The three biggest cost drivers are things you can see before you commit. Drop
              your design onto a photo of your body with inkPEEK to lock in size and
              placement — your consultation gets sharper, and you avoid the cost of regret.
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
                href="/guides/tattoo-removal-coverup"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Removal &amp; cover-up guide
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
