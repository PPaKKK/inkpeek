import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { JsonLd, articleJsonLd, faqJsonLd } from '@/components/JsonLd';
import { RevealGroup } from '@/components/Reveal';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MessageSquareText,
  ClipboardList,
  Camera,
  Handshake,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'How to Show Your Tattoo Artist Exactly What You Want | inkPEEK',
  description:
    'Skip the "about this big, right here" guesswork. Bring your artist a preview of the design on your own body — what to prepare, how to make a screenshot they can actually work from, and what to ask at the consultation.',
  alternates: { canonical: '/preview/guides/show-your-artist' },
  openGraph: {
    title: 'How to Show Your Tattoo Artist Exactly What You Want | inkPEEK',
    description:
      'Bring your artist a preview of the design on your own body — what to prepare and how to make a screenshot they can work from.',
    url: '/preview/guides/show-your-artist',
    type: 'article',
  },
};

const SECTIONS = [
  { id: 'why-words-fail', nav: 'Why words fail' },
  { id: 'what-to-bring', nav: 'What to bring' },
  { id: 'screenshot', nav: 'A usable screenshot' },
  { id: 'artist-side', nav: "The artist's side" },
  { id: 'faq', nav: 'FAQ' },
];

const SECTION_BOX = 'scroll-mt-24 rounded-2xl border border-white/10 bg-[#202025] p-6';

const BRING_ITEMS = [
  {
    title: 'The original design file',
    body: 'The cleanest, highest-resolution version of the design you have — the artist works from this, not from the preview. A photo of a sketch works; a crisp PNG works better.',
  },
  {
    title: 'A preview screenshot on your body',
    body: 'One screenshot of the design placed on a photo of the actual spot, at the size you validated. This single image answers placement, size, and angle at once — the three things words describe worst.',
  },
  {
    title: 'A real-world measurement',
    body: 'One number: "about 12 cm tall." Measure the area on your body and scale it from the preview. Artists think in centimeters, not in fractions of a phone screen.',
  },
  {
    title: 'Optional: one or two alternates',
    body: 'If you hesitated between two sizes or two spots, bring both screenshots and say so. "I preferred A but considered B" is useful information, not indecision.',
  },
];

const SCREENSHOT_STEPS = [
  {
    title: 'Photograph the real spot',
    body: 'Use a clear, well-lit photo of the exact placement — the same photo rules that make a good preview make a good reference. See the placement guides for spot-specific tips.',
  },
  {
    title: 'Place the design carefully',
    body: 'Position, size, and angle it the way you actually want it. Spend the extra two minutes on the angle — "slightly tilted toward the wrist" is exactly the nuance that gets lost in conversation.',
  },
  {
    title: 'Screenshot the final result',
    body: 'Capture the full frame, not a zoomed crop — the artist needs to see the design in the context of your body, with landmarks like your elbow or shoulder visible for scale.',
  },
  {
    title: 'Send it ahead if you can',
    body: 'Many artists take booking inquiries by email or DM. Attaching the design file, the preview screenshot, and your measurement gets you a faster, more accurate quote — and a better-prepared consultation.',
  },
];

const ARTIST_BENEFITS = [
  {
    title: 'Quotes get more accurate',
    body: 'Price depends heavily on size and placement. A screenshot with a measurement lets the artist quote the piece you actually want, instead of a range that covers their uncertainty.',
  },
  {
    title: 'The consultation starts further ahead',
    body: 'Instead of spending the session reconstructing what you mean, the artist reacts to a concrete proposal — and their expertise goes into improving it, not decoding it.',
  },
  {
    title: 'Fewer revision rounds on the stencil',
    body: 'The stencil the artist prepares is far more likely to match your expectation on the first try when they’ve seen the size and placement you validated.',
  },
  {
    title: 'It shows you’ve thought it through',
    body: 'Artists take clients more seriously when the request is specific. A validated preview signals you’ll show up, sit well, and not ask for a redesign at the appointment.',
  },
];

const FAQ = [
  {
    q: 'Will an artist mind being shown a mockup?',
    a: 'The opposite, in most cases — ambiguity is the expensive part of consultations. Just present it as "this is the size and placement I want" rather than "reproduce this exactly," and stay open to their technical adjustments.',
  },
  {
    q: 'Should I send the preview before the consultation or bring it in person?',
    a: 'Both. Send it with your booking inquiry so the quote reflects the real piece, then have it on your phone at the consultation for the placement discussion.',
  },
  {
    q: 'What if the artist suggests a different size or spot?',
    a: 'Listen — they know how skin, movement, and aging affect a design better than any preview. The point of bringing one isn’t to win the discussion; it’s to make sure the discussion is about the same tattoo.',
  },
];

export default function ShowYourArtistPage() {
  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <JsonLd
        data={articleJsonLd({
          path: '/preview/guides/show-your-artist',
          headline: 'How to Show Your Tattoo Artist Exactly What You Want',
          description:
            'Bring your artist a preview of the design on your own body — what to prepare, how to make a screenshot they can actually work from, and what to ask at the consultation.',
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
            How to Show Your Tattoo Artist Exactly What You Want
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            Most tattoo disappointment isn&apos;t bad work — it&apos;s a good
            artist faithfully executing a brief that never matched what the client
            had in mind. The fix is cheap: replace &ldquo;about this big, right
            here&rdquo; with an image of the design on your own body. Here&apos;s
            what to prepare and how to hand it over.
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
          {/* 1. Why words fail */}
          <section id="why-words-fail" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fee2e2] text-[#dc2626]">
                <MessageSquareText size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Why &ldquo;about this big, right here&rdquo; goes wrong
              </h2>
            </div>
            <p className="mb-4">
              A consultation compresses three spatial decisions — where exactly,
              how big, at what angle — into words and a finger pointed at your
              arm. The artist translates that into a sketch through their own
              assumptions. Usually they&apos;re close. Sometimes they&apos;re not,
              and nobody finds out until the stencil is on your skin and the
              appointment clock is running.
            </p>
            <p>
              A preview screenshot removes the translation step. The artist sees
              the same image you validated — same spot, same scale, same tilt —
              and the conversation starts from agreement instead of
              reconstruction.
            </p>
          </section>

          {/* 2. What to bring */}
          <section id="what-to-bring" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#2291ff]">
                <ClipboardList size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                The consultation package: what to bring
              </h2>
            </div>
            <figure className="mb-5">
              <img
                src="/guides/consultation-package.webp"
                alt="The three things to bring to a tattoo consultation — the original swallow design file, the inkPEEK preview of it on a forearm, and the same preview annotated with a 12 cm measurement"
                loading="lazy"
                className="w-full rounded-xl border border-white/10"
              />
              <figcaption className="mt-2 text-xs text-[#71717a] text-center">
                The whole brief in three images: the design, the placement, the
                size.
              </figcaption>
            </figure>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BRING_ITEMS.map((item) => (
                <div key={item.title} className="rounded-xl border border-white/10 bg-[#232329] p-5">
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{item.title}</h3>
                  <p className="text-sm">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm">
              Not sure about the size yet? Settle it first with the{' '}
              <Link href="/preview/guides/tattoo-size" className="text-[#f19a3e] hover:underline">
                3-size method
              </Link>
              .
            </p>
          </section>

          {/* 3. A usable screenshot */}
          <section id="screenshot" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f1ebfe] text-[#7c3aed]">
                <Camera size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Making a screenshot your artist can work from
              </h2>
            </div>
            <ol className="flex flex-col gap-4 list-none">
              {SCREENSHOT_STEPS.map((step, i) => (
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
            <figure className="mt-6">
              <img
                src="/guides/screenshot-do-dont.webp"
                alt="Two versions of the same inkPEEK preview — a full-frame screenshot where the elbow and wrist show the tattoo's scale, versus a zoomed crop where size can't be judged"
                loading="lazy"
                className="w-full rounded-xl border border-white/10"
              />
              <figcaption className="mt-2 text-xs text-[#71717a] text-center">
                Same preview, two screenshots — only the full frame tells your
                artist how big the piece actually is.
              </figcaption>
            </figure>
            <p className="mt-5 text-sm">
              Spot-specific photo tips:{' '}
              <Link href="/preview/forearm" className="text-[#f19a3e] hover:underline">forearm</Link>,{' '}
              <Link href="/preview/shoulder" className="text-[#f19a3e] hover:underline">shoulder</Link>,{' '}
              <Link href="/preview/back" className="text-[#f19a3e] hover:underline">back</Link>,{' '}
              <Link href="/preview/thigh" className="text-[#f19a3e] hover:underline">thigh</Link>.
            </p>
          </section>

          {/* 4. The artist's side */}
          <section id="artist-side" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eafaf0] text-[#16a34a]">
                <Handshake size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                What it changes on the artist&apos;s side
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ARTIST_BENEFITS.map((item) => (
                <div key={item.title} className="rounded-xl border border-white/10 bg-[#232329] p-5">
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{item.title}</h3>
                  <p className="text-sm">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm">
              One caveat: the preview shows placement and scale, not final
              rendering. Line weight, shading, and how the design adapts to your
              skin are the artist&apos;s craft — bring the preview as a brief, and
              leave room for their judgment.
            </p>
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
              Walk in with the answer, not the question
            </h2>
            <p className="mb-6 mx-auto max-w-xl">
              Make the preview, screenshot it, and your next consultation starts
              from &ldquo;yes, exactly that&rdquo; instead of twenty minutes of
              pointing.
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
                First, get the size right
                <ChevronRight size={14} />
              </Link>
              <Link
                href="/guides/tattoo-cost"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                How pricing works
                <ChevronRight size={14} />
              </Link>
            </div>
          </section>
        </RevealGroup>
      </main>
    </div>
  );
}
