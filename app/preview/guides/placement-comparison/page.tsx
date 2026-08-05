import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { JsonLd, articleJsonLd, faqJsonLd } from '@/components/JsonLd';
import { RevealGroup } from '@/components/Reveal';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowLeftRight,
  ListOrdered,
  Scale,
  MapPin,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Same Tattoo, Different Placement — Compare Before You Commit | inkPEEK',
  description:
    'The same design reads completely differently on a forearm, shoulder, back, or thigh. How to preview one design across several placements on your own photos, and the four questions that decide between them.',
  alternates: { canonical: '/preview/guides/placement-comparison' },
  openGraph: {
    title: 'Same Tattoo, Different Placement — Compare Before You Commit | inkPEEK',
    description:
      'Preview one design across several placements on your own photos, and use four questions to decide between them.',
    url: '/preview/guides/placement-comparison',
    type: 'article',
  },
};

const SECTIONS = [
  { id: 'why-different', nav: 'Why placement changes everything' },
  { id: 'method', nav: 'The comparison method' },
  { id: 'criteria', nav: 'Four deciding questions' },
  { id: 'placements', nav: 'Placement guides' },
  { id: 'faq', nav: 'FAQ' },
];

const SECTION_BOX = 'scroll-mt-24 rounded-2xl border border-white/10 bg-[#202025] p-6';

const METHOD_STEPS = [
  {
    title: 'Photograph every spot on your shortlist',
    body: 'Two or three candidate placements, one clear photo each — same lighting if you can, so the comparison is fair. A forearm shot, a shoulder shot, a thigh shot.',
  },
  {
    title: 'Place the same design on each photo',
    body: 'Run the preview once per photo with the identical design. Size it appropriately for each canvas — the right size on a forearm and the right size on a back are different numbers, and that difference is part of the answer.',
  },
  {
    title: 'Screenshot each result',
    body: 'Full frame, not zoomed. You want to see the design in the context of the whole body part, the way other people will actually see it.',
  },
  {
    title: 'Compare them side by side',
    body: 'Put the screenshots next to each other and react honestly. One of them usually clicks in a way the others don’t — and now the feeling is based on your body, not a stock-photo model’s.',
  },
];

const CRITERIA = [
  {
    title: 'Who is it for — you or others?',
    body: 'A forearm faces outward; you and everyone else see it daily. A back piece is mostly for others; a thigh is mostly for you. Decide who the audience is, and the placement often decides itself.',
  },
  {
    title: 'How much will it hurt?',
    body: 'The same session is a different experience by body part — a cushioned outer thigh is far easier to sit through than ribs or spine. Check the pain chart for your candidates before falling in love with one.',
  },
  {
    title: 'How will it age and flex?',
    body: 'High-friction and high-flex areas (hands, feet, inner joints) blur faster. Spots that stretch with weight change (stomach, upper arm) shift over decades. Broad, stable canvases like the outer thigh and back age most gracefully.',
  },
  {
    title: 'What does your life require?',
    body: 'Dress codes, sun exposure at work or sport, and how often the spot is covered by clothing all matter for both healing and long-term fading. The best placement fits the life you actually live.',
  },
];

const FAQ = [
  {
    q: 'Do I need identical photos for a fair comparison?',
    a: 'Similar is enough — clear focus, even light, the area filling most of the frame. What matters is that each preview is realistic for its spot, not that the photos match each other perfectly.',
  },
  {
    q: 'The design only fits one of the spots at the size I want. Is that my answer?',
    a: 'It’s a strong signal. A design that needs shrinking beyond readability on a wrist, but sits naturally on a forearm, is telling you where it wants to live — size and placement are one decision, not two.',
  },
  {
    q: 'Can I show my artist more than one option?',
    a: 'Yes — bring your top choice plus the runner-up screenshot and say which you prefer. Artists give better placement advice when they can see what you compared.',
  },
];

export default function PlacementComparisonPage() {
  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <JsonLd
        data={articleJsonLd({
          path: '/preview/guides/placement-comparison',
          headline: 'Same Tattoo, Different Placement — Compare Before You Commit',
          description:
            'The same design reads completely differently on a forearm, shoulder, back, or thigh. How to preview one design across several placements on your own photos, and the four questions that decide between them.',
          datePublished: '2026-08-05',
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
          href="/preview"
          className="flex items-center gap-1 text-sm text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
        >
          <ChevronLeft size={16} />
          Preview hub
        </Link>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f19a3e]">
            Using inkPEEK
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[#fafafa]">
            Same Tattoo, Different Placement — Compare Before You Commit
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            People agonize over the design and then pick the placement in a
            minute. But a design isn&apos;t a tattoo until it&apos;s somewhere —
            and the same artwork can feel bold on a forearm, quiet on a thigh, and
            lost on a back. Here&apos;s how to put one design on several spots of
            your own body and choose with evidence instead of instinct.
          </p>
          <p className="mt-3 text-sm text-[#71717a]">Published August 5, 2026</p>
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
          {/* 1. Why placement changes everything */}
          <section id="why-different" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff3e6] text-[#f19a3e]">
                <ArrowLeftRight size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Why the same design reads differently everywhere
              </h2>
            </div>
            <p className="mb-4">
              Three things change with placement, and none of them show up on a
              flat drawing. <span className="text-[#fafafa] font-semibold">Curvature</span>{' '}
              — a shoulder bends a design around itself while a back displays it
              almost flat. <span className="text-[#fafafa] font-semibold">Canvas scale</span>{' '}
              — the identical 12 cm piece dominates a wrist and whispers on a
              back. <span className="text-[#fafafa] font-semibold">Viewing angle</span>{' '}
              — a forearm is seen up close and straight-on; a thigh is usually
              seen at a distance, foreshortened.
            </p>
            <p className="mb-6">
              This is why a design you loved on someone else&apos;s arm can
              disappoint on your own back, and why the comparison has to happen on
              photos of <em>your</em> body — not on a chart of generic
              silhouettes.
            </p>
            <figure>
              <img
                src="/guides/placement-comparison.webp"
                alt="The same angel-wings tattoo design previewed with inkPEEK on four placements — chest, shoulder, back, and thigh — each reading completely differently"
                loading="lazy"
                className="w-full rounded-xl border border-white/10"
              />
              <figcaption className="mt-2 text-xs text-[#71717a] text-center">
                One design, four placements, previewed with inkPEEK — bold on the
                chest, wrapped on the shoulder, symmetric on the back, elongated
                on the thigh.
              </figcaption>
            </figure>
          </section>

          {/* 2. The method */}
          <section id="method" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#2291ff]">
                <ListOrdered size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                The comparison method
              </h2>
            </div>
            <p className="mb-6">
              One design, two or three photos, and the{' '}
              <Link href="/upload" className="text-[#f19a3e] hover:underline">
                preview tool
              </Link>{' '}
              — the whole comparison takes about twenty minutes.
            </p>
            <ol className="flex flex-col gap-4 list-none">
              {METHOD_STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f19a3e]/15 text-sm font-bold text-[#f19a3e]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#fafafa] mb-1">{step.title}</h3>
                    <p className="text-sm">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm">
              Sizing each version honestly matters — the{' '}
              <Link href="/preview/guides/tattoo-size" className="text-[#f19a3e] hover:underline">
                3-size method
              </Link>{' '}
              works per placement, too.
            </p>
          </section>

          {/* 3. Criteria */}
          <section id="criteria" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f1ebfe] text-[#7c3aed]">
                <Scale size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Four questions that decide between placements
              </h2>
            </div>
            <p className="mb-6">
              When two previews both look good, the tie-breakers aren&apos;t
              visual:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CRITERIA.map((item) => (
                <div key={item.title} className="rounded-xl border border-white/10 bg-[#232329] p-5">
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{item.title}</h3>
                  <p className="text-sm">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link
                href="/guides/tattoo-pain"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Pain chart by body part
                <ChevronRight size={14} />
              </Link>
              <Link
                href="/guides/tattoo-aftercare"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Healing &amp; long-term care
                <ChevronRight size={14} />
              </Link>
            </div>
          </section>

          {/* 4. Placement guides */}
          <section id="placements" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eafaf0] text-[#16a34a]">
                <MapPin size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Deep-dive by placement
              </h2>
            </div>
            <p className="mb-4">
              Each candidate on your shortlist has its own guide — photo tips for
              an accurate preview, pain notes, and styles that suit the spot:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { href: '/preview/forearm', label: 'Forearm' },
                { href: '/preview/shoulder', label: 'Shoulder' },
                { href: '/preview/back', label: 'Back' },
                { href: '/preview/thigh', label: 'Thigh' },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-xl border border-white/10 bg-[#232329] p-4 text-center text-sm font-semibold text-[#fafafa] transition-colors hover:border-white/25"
                >
                  {label}
                  <span className="block text-xs font-normal text-[#a1a1aa] mt-0.5">
                    preview guide
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* 5. FAQ */}
          <section id="faq" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff3e6] text-[#f19a3e]">
                <HelpCircle size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Frequently asked questions
              </h2>
            </div>
            <div className="flex flex-col gap-3">
              {FAQ.map((item) => (
                <div key={item.q} className="rounded-xl border border-white/10 bg-[#232329] p-5">
                  <h3 className="mb-1.5 font-semibold text-[#fafafa]">{item.q}</h3>
                  <p className="text-sm">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className={`${SECTION_BOX} text-center`}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-3">
              Let your own body break the tie
            </h2>
            <p className="mb-6 mx-auto max-w-xl">
              Two photos, one design, twenty minutes — and the placement question
              answers itself.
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
                href="/preview/guides/tattoo-size"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Get the size right
                <ChevronRight size={14} />
              </Link>
              <Link
                href="/preview/guides/show-your-artist"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Then show your artist
                <ChevronRight size={14} />
              </Link>
            </div>
          </section>
        </RevealGroup>
      </main>
    </div>
  );
}
