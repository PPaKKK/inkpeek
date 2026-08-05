import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { JsonLd, articleJsonLd, faqJsonLd } from '@/components/JsonLd';
import { RevealGroup } from '@/components/Reveal';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Ruler,
  ListOrdered,
  Calculator,
  MapPin,
  AlertTriangle,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'How to Choose Your Tattoo Size — Preview It First | inkPEEK',
  description:
    'A practical method for deciding tattoo size before you commit: preview the same design at three sizes on your own photo, compare screenshots, and convert the result to real-world centimeters.',
  alternates: { canonical: '/preview/guides/tattoo-size' },
  openGraph: {
    title: 'How to Choose Your Tattoo Size — Preview It First | inkPEEK',
    description:
      'Preview the same design at three sizes on your own photo, compare screenshots, and convert the result to real-world centimeters.',
    url: '/preview/guides/tattoo-size',
    type: 'article',
  },
};

const SECTIONS = [
  { id: 'why-size', nav: 'Why size matters' },
  { id: 'method', nav: 'The 3-size method' },
  { id: 'real-size', nav: 'Real-world size' },
  { id: 'placement', nav: 'Size by placement' },
  { id: 'mistakes', nav: 'Common mistakes' },
  { id: 'faq', nav: 'FAQ' },
];

const SECTION_BOX = 'scroll-mt-24 rounded-2xl border border-white/10 bg-[#202025] p-6';

const METHOD_STEPS = [
  {
    title: 'Photograph the exact spot',
    body: 'Take a clear photo of the placement you’re considering, with the whole area in frame — elbow to wrist for a forearm piece, hip to knee for a thigh piece. The preview scales the design relative to your body, so the frame is your ruler.',
  },
  {
    title: 'Place the design at three sizes',
    body: 'In the editor, position your design at the size you first imagined. Screenshot it. Then make it noticeably smaller and screenshot again. Then noticeably larger — about 30% each way — and screenshot a third time.',
  },
  {
    title: 'Compare the screenshots side by side',
    body: 'Don’t judge from memory — put the three screenshots next to each other. Almost everyone finds their first instinct sits at the small end once they see the options together.',
  },
  {
    title: 'Sleep on it, then re-check',
    body: 'Look at your favorite again the next day at actual arm’s length, not zoomed in. A size that still feels right after a day and a fresh look is a size you can walk into the studio with.',
  },
];

const MISTAKES = [
  {
    title: 'Judging size on a zoomed-in phone screen',
    body: 'Zoomed in, every design looks big and detailed. Judge the preview at the distance people will actually see the tattoo from — roughly arm’s length.',
  },
  {
    title: 'Shrinking a detailed design to make it "safe"',
    body: 'Fine lines and small text need physical space to stay readable as ink spreads slightly over the years. If you love the detail, the honest options are keeping the size or simplifying the design — not scaling it down.',
  },
  {
    title: 'Choosing size before choosing placement',
    body: 'The same 10 cm design fills a wrist and disappears on a back. Decide where first, then size the design to that canvas — previewing on the actual photo makes this automatic.',
  },
  {
    title: 'Ignoring how the body moves',
    body: 'A size that fits a straight arm can crease or distort when you bend it. If the spot flexes, preview a photo in both positions before locking the size in.',
  },
];

const FAQ = [
  {
    q: 'Is the size in the preview true to life?',
    a: 'The design is scaled relative to your body in the photo, so proportions are accurate to the frame. To translate it into centimeters, measure the real area (say, your forearm is 25 cm long) and compare — if the design spans about half your forearm in the preview, plan for roughly 12–13 cm.',
  },
  {
    q: 'What if I can’t decide between two sizes?',
    a: 'Take the larger one to your artist and ask. Artists resize designs at consultation all the time, and scaling a design down is far easier than adding detail to scale it up. Your preview screenshots give them exactly the context they need.',
  },
  {
    q: 'Do small tattoos really age worse?',
    a: 'Not inherently — simple small designs age fine. The risk is packing detail into a small area: ink spreads slightly over years, and tightly spaced lines can blur together. If your design is detailed, give it room.',
  },
];

export default function TattooSizePreviewPage() {
  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <JsonLd
        data={articleJsonLd({
          path: '/preview/guides/tattoo-size',
          headline: 'How to Choose Your Tattoo Size — Preview It First',
          description:
            'A practical method for deciding tattoo size before you commit: preview the same design at three sizes on your own photo, compare screenshots, and convert the result to real-world centimeters.',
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
            How to Choose Your Tattoo Size — Preview It First
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            Ask people what they&apos;d change about their tattoo and one answer
            comes up constantly: &ldquo;I wish I&apos;d gone bigger.&rdquo; Size is
            the decision most often regretted — and the hardest to judge from a
            drawing on paper. This guide walks through a simple method for settling
            it with your own eyes, using a preview on your own body, before any
            needle is involved.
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
          {/* 1. Why size matters */}
          <section id="why-size" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff3e6] text-[#f19a3e]">
                <Ruler size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Why size is the decision people regret
              </h2>
            </div>
            <p className="mb-4">
              Style can be chosen from an artist&apos;s portfolio. Placement can be
              reasoned about. But size lives in the gap between imagination and
              reality: a design that feels bold on a sketchpad can read as timid on
              a shoulder, and a &ldquo;small, subtle&rdquo; piece can turn into a
              gray smudge from two meters away.
            </p>
            <p className="mb-4">
              The asymmetry makes it worse. A tattoo that turned out too small is
              hard to fix — adding to it later rarely looks planned. A tattoo
              sized honestly for its placement settles in, stays readable as the
              ink ages, and looks intentional. That&apos;s why the most common
              regret isn&apos;t the design — it&apos;s the ten percent of size
              courage that was missing at the decision moment.
            </p>
            <p>
              The fix isn&apos;t &ldquo;always go bigger.&rdquo; It&apos;s
              replacing guesswork with a look at the real thing — which is exactly
              what a preview on your own photo gives you.
            </p>
          </section>

          {/* 2. The method */}
          <section id="method" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#2291ff]">
                <ListOrdered size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                The 3-size method
              </h2>
            </div>
            <p className="mb-6">
              Fifteen minutes with the{' '}
              <Link href="/upload" className="text-[#f19a3e] hover:underline">
                preview tool
              </Link>{' '}
              is enough. The point is to stop comparing sizes in your head and put
              them in front of your eyes instead. Here&apos;s the same design
              previewed with inkPEEK at three sizes on the same forearm photo —
              notice how differently each one carries:
            </p>
            <figure className="mb-6">
              <img
                src="/guides/size-comparison.webp"
                alt="The same swallow tattoo design previewed with inkPEEK at three sizes — small, medium, and large — on the same forearm photo"
                loading="lazy"
                className="w-full rounded-xl border border-white/10"
              />
              <figcaption className="mt-2 text-xs text-[#71717a] text-center">
                One design, one photo, three sizes — made with the inkPEEK editor.
              </figcaption>
            </figure>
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
            <figure className="mt-6">
              <img
                src="/guides/editor-screenshot.webp"
                alt="The inkPEEK editor with a swallow design being positioned on a forearm photo — layers panel, blend toggle, and resize handles visible"
                loading="lazy"
                className="w-full rounded-xl border border-white/10"
              />
              <figcaption className="mt-2 text-xs text-[#71717a] text-center">
                Resizing happens right in the editor — drag the handles, screenshot
                each size, and keep the blend on for a realistic read.
              </figcaption>
            </figure>
          </section>

          {/* 3. Real-world size */}
          <section id="real-size" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f1ebfe] text-[#7c3aed]">
                <Calculator size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Turning the preview into centimeters
              </h2>
            </div>
            <p className="mb-4">
              Your artist will ask for a number, so convert the preview you chose
              into real-world size. It takes one measurement:
            </p>
            <div className="rounded-xl border border-white/10 bg-[#232329] p-5 mb-4">
              <ol className="flex flex-col gap-2 text-sm list-decimal list-inside">
                <li>Measure the body area in your photo — say your forearm is 25 cm from elbow to wrist.</li>
                <li>Look at what fraction of that area the design covers in your chosen preview — say about half.</li>
                <li>That&apos;s your number: roughly 12–13 cm tall. Tell your artist that, alongside the screenshot.</li>
              </ol>
            </div>
            <figure className="mb-4">
              <img
                src="/guides/size-real-world.webp"
                alt="An inkPEEK forearm preview annotated with measurements — the forearm is about 25 cm and the design spans about 12 cm of it"
                loading="lazy"
                className="w-full max-w-lg mx-auto rounded-xl border border-white/10"
              />
              <figcaption className="mt-2 text-xs text-[#71717a] text-center">
                The frame is your ruler: measure the body part once, and the
                design&apos;s size falls out of the preview.
              </figcaption>
            </figure>
            <p className="text-sm">
              It doesn&apos;t need to be millimeter-exact — the artist will fine-tune
              with a printed stencil at your appointment. What the number and
              screenshot do is anchor the conversation to the size you actually
              validated, instead of a verbal &ldquo;medium-ish.&rdquo;
            </p>
          </section>

          {/* 4. Size by placement */}
          <section id="placement" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eafaf0] text-[#16a34a]">
                <MapPin size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                The same size reads differently by placement
              </h2>
            </div>
            <p className="mb-4">
              A 12 cm design dominates a wrist, sits comfortably on a forearm, and
              gets lost on a back. Before you lock in a size, make sure it&apos;s
              sized for the canvas it&apos;s going on — each placement guide below
              has photo tips and a real preview example for that spot:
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

          {/* 5. Common mistakes */}
          <section id="mistakes" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fee2e2] text-[#dc2626]">
                <AlertTriangle size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Common sizing mistakes
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MISTAKES.map((m) => (
                <div key={m.title} className="rounded-xl border border-white/10 bg-[#232329] p-5">
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{m.title}</h3>
                  <p className="text-sm">{m.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. FAQ */}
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
              Settle the size question today
            </h2>
            <p className="mb-6 mx-auto max-w-xl">
              Upload your design and a photo of the spot, try it at three sizes,
              and walk into your consultation knowing — not hoping — it&apos;s
              right.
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
                href="/preview"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Preview by body part
                <ChevronRight size={14} />
              </Link>
              <Link
                href="/guides/tattoo-cost"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                How size affects cost
                <ChevronRight size={14} />
              </Link>
            </div>
          </section>
        </RevealGroup>
      </main>
    </div>
  );
}
