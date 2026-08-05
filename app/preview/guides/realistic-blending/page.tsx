import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { JsonLd, articleJsonLd, faqJsonLd } from '@/components/JsonLd';
import { RevealGroup } from '@/components/Reveal';
import { BlendIfDemo } from '@/components/BlendIfDemo';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sticker,
  Droplets,
  Sparkles,
  SlidersHorizontal,
  Lightbulb,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Why Your Tattoo Preview Looks Inked, Not Stickered | inkPEEK',
  description:
    'Most tattoo mockups fail because the design ignores the skin’s light and shadow. How inkPEEK’s blend feature works, what the A·B·C·D handles do — with an interactive demo — and the settings we recommend after building it.',
  alternates: { canonical: '/preview/guides/realistic-blending' },
  openGraph: {
    title: 'Why Your Tattoo Preview Looks Inked, Not Stickered | inkPEEK',
    description:
      'How inkPEEK’s blend feature makes previews look like real ink — with an interactive demo of the A·B·C·D handles.',
    url: '/preview/guides/realistic-blending',
    type: 'article',
  },
};

const SECTIONS = [
  { id: 'handles', nav: 'Try it live' },
  { id: 'why-fake', nav: 'Why mockups look fake' },
  { id: 'ink-in-skin', nav: 'Ink lives in the skin' },
  { id: 'blend-if', nav: 'The Blend If idea' },
  { id: 'how-to-use', nav: 'Using it in the editor' },
  { id: 'tips', nav: 'Getting the best result' },
  { id: 'faq', nav: 'FAQ' },
];

const SECTION_BOX = 'scroll-mt-24 rounded-2xl border border-white/10 bg-[#202025] p-6';

const HANDLE_CARDS = [
  {
    id: 'A',
    name: 'Shadow fade start',
    body: 'Skin darker than this luminance hides the ink completely. At the default of 0, nothing is ever hidden in shadow.',
  },
  {
    id: 'B',
    name: 'Shadow fade end',
    body: 'From here up, ink is at full strength. The A→B span is a soft ramp, not a hard cut — the wider it is, the gentler the transition.',
  },
  {
    id: 'C',
    name: 'Highlight fade start',
    body: 'Skin brighter than this starts to win over the ink. Drag C left and more of the design thins out — useful on glossy, high-sheen photos.',
  },
  {
    id: 'D',
    name: 'Highlight fade end',
    body: 'At this brightness and above, the skin’s sheen fully covers the ink. Keep a wide C→D gap for a soft, believable falloff.',
  },
];

const TIPS = [
  {
    title: 'Photos where it shines',
    body: 'Soft directional light — like a window — gives skin a gentle sheen, and that’s exactly what the blend feeds on. The clearer the light and shadow, the more convincing the result.',
  },
  {
    title: 'Photos where it’s subtle',
    body: 'Direct flash or perfectly even lighting leaves little contrast to work with, so the effect looks minor. That’s fine — there’s nothing for the blend to fix.',
  },
  {
    title: 'Overdo it and you get a ghost',
    body: 'Drag C too far left and half the design melts away — which reads as fake in the opposite direction. “Natural on a second look” is the target, and Auto Apply usually lands right there.',
  },
  {
    title: 'Send screenshots with blend on',
    body: 'When you share a preview with your artist, keep the blend enabled — it’s the closest picture of how the real ink will sit in your skin.',
  },
];

const FAQ = [
  {
    q: 'Can I just leave the blend off?',
    a: 'For judging position and size only, sure. But when you’re deciding how the tattoo will actually feel on your skin, turn it on — real ink always responds to the skin’s light and shadow, so the blended preview is the honest one.',
  },
  {
    q: 'I pressed Auto Apply and barely see a difference.',
    a: 'Flat, even lighting gives the blend little to work with — that’s normal, not a bug. Try a photo taken in directional light (near a window works well) and the difference becomes obvious.',
  },
  {
    q: 'Does this work on bold color tattoos too?',
    a: 'Yes. The blend reacts to your skin’s brightness, not the design’s colors — blackwork and full-color old school pieces both settle into the skin by the same rule.',
  },
];

export default function RealisticBlendingPage() {
  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <JsonLd
        data={articleJsonLd({
          path: '/preview/guides/realistic-blending',
          headline: 'Why Your Tattoo Preview Looks Inked, Not Stickered',
          description:
            'How inkPEEK’s blend feature works, what the A·B·C·D handles do, and the settings we recommend after building and testing it.',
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
            Why Your Tattoo Preview Looks Inked, Not Stickered
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            Nine out of ten tattoo mockups read as fake at a glance — and once
            that happens, you can&apos;t judge size or placement seriously anymore.
            This guide explains how inkPEEK avoids the sticker look, what the
            editor&apos;s Blend feature actually does, and how to drive it —
            including an interactive copy of the A·B·C·D slider and the settings
            we arrived at after testing it hundreds of times while building the
            tool.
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
          {/* 1. Try it live */}
          <section id="handles" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff3e6] text-[#f19a3e]">
                <SlidersHorizontal size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Try it live: the A·B·C·D handles
              </h2>
            </div>
            <p className="mb-5">
              This is a working copy of the editor&apos;s slider, wired to a real
              inkPEEK shoulder preview — the photo recomputes live with the exact
              rule the editor applies. The track is the skin&apos;s brightness
              from darkest to brightest; the orange strip shows how visible the
              ink is at each brightness.{' '}
              <span className="font-semibold text-[#fafafa]">
                Drag C to the left and watch the ink melt off the sheen
              </span>
              — and read on below for why this makes previews look real:
            </p>

            <BlendIfDemo />

            <figure className="mt-5">
              <img
                src="/guides/blend-off-on.webp"
                alt="The same inkPEEK shoulder preview twice — with blend off the tattoo sits like a sticker; with blend on the ink thins naturally where the skin sheens"
                loading="lazy"
                className="w-full rounded-xl border border-white/10"
              />
              <figcaption className="mt-2 text-xs text-[#71717a] text-center">
                Same preview, one toggle — with blend on, the ink gives way to the
                skin&apos;s sheen instead of sitting on top of it.
              </figcaption>
            </figure>


            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HANDLE_CARDS.map((h) => (
                <div key={h.id} className="rounded-xl border border-white/10 bg-[#232329] p-5">
                  <div className="mb-1.5 flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f19a3e] bg-[#1b1b1f] text-xs font-bold text-[#f19a3e]">
                      {h.id}
                    </span>
                    <h3 className="font-semibold text-[#fafafa]">{h.name}</h3>
                  </div>
                  <p className="text-sm">{h.body}</p>
                </div>
              ))}
            </div>

            {/* Maker's note */}
            <div className="mt-5 flex gap-3 rounded-xl border border-[#f19a3e]/30 bg-[#f19a3e]/10 p-5">
              <Lightbulb size={18} className="mt-0.5 shrink-0 text-[#f19a3e]" />
              <div className="text-sm text-[#d4d4d8] leading-relaxed">
                <p className="mb-2 font-bold text-[#f19a3e]">
                  Maker&apos;s note: why A and B default to 0
                </p>
                <p className="mb-2">
                  That&apos;s not an oversight — it&apos;s a deliberate default.
                  While building inkPEEK we tested shadow fading extensively, and
                  even a small amount made the ink look like it was{' '}
                  <em>punching through</em> dark areas — instantly fake. Real ink
                  doesn&apos;t vanish in shadow; it simply darkens with the skin.
                </p>
                <p>
                  Highlight fading (C·D) is different: it matches what real ink
                  does under sheen, so it reads as natural. That&apos;s why Auto
                  Apply only computes C and D and leaves A·B at 0. Our
                  recommendation: leave A·B alone, and let Auto Apply drive C·D.
                </p>
              </div>
            </div>
          </section>

          {/* 2. Why mockups look fake */}
          <section id="why-fake" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fee2e2] text-[#dc2626]">
                <Sticker size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Why most tattoo mockups look fake
              </h2>
            </div>
            <p className="mb-4">
              One cause: <span className="font-semibold text-[#fafafa]">the design is pasted flat on top of the photo.</span>{' '}
              A sticker-style composite ignores three things at once:
            </p>
            <ul className="flex flex-col gap-2.5 mb-4">
              <li className="pl-4 border-l border-white/10">
                <span className="font-semibold text-[#fafafa]">The body&apos;s curves</span> — your arm is a
                cylinder; the pasted design stays a flat rectangle.
              </li>
              <li className="pl-4 border-l border-white/10">
                <span className="font-semibold text-[#fafafa]">The skin&apos;s light</span> — the photo has
                highlights and shadows, but the pasted design is equally bright everywhere.
              </li>
              <li className="pl-4 border-l border-white/10">
                <span className="font-semibold text-[#fafafa]">What ink is</span> — a real tattoo lives{' '}
                <em>in</em> the skin, not on it.
              </li>
            </ul>
            <p>
              The first problem is solved by inkPEEK&apos;s depth-aware wrapping.
              This guide is about the second and third — the light.
            </p>
          </section>

          {/* 3. Ink lives in the skin */}
          <section id="ink-in-skin" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#2291ff]">
                <Droplets size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Real ink lives in the skin
              </h2>
            </div>
            <p className="mb-4">Look closely at any healed tattoo in person:</p>
            <ul className="flex flex-col gap-2.5 mb-4">
              <li className="pl-4 border-l border-white/10">
                Where light hits directly and the skin <em>sheens</em>, the ink
                colors thin out and the skin&apos;s gloss rises over them.
              </li>
              <li className="pl-4 border-l border-white/10">
                In shadow, the ink darkens <em>together with</em> the skin — it
                never disappears.
              </li>
              <li className="pl-4 border-l border-white/10">
                In other words, ink doesn&apos;t ignore the lighting — it follows
                the skin&apos;s light exactly.
              </li>
            </ul>
            <p>
              That&apos;s the tell that betrays sticker composites: skin that
              glistens with a razor-sharp, uniformly vivid design sitting on top
              of it. Your brain flags the mismatch instantly — &ldquo;that&apos;s
              a separate layer.&rdquo;
            </p>
          </section>

          {/* 4. The Blend If idea */}
          <section id="blend-if" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f1ebfe] text-[#7c3aed]">
                <Sparkles size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Blend If — a pro retouching trick, automated
              </h2>
            </div>
            <p className="mb-4">
              Photoshop has a feature professional retouchers use for exactly
              this: <span className="font-semibold text-[#fafafa]">Blend If</span>. The rule it
              implements is simple — &ldquo;let the <em>underlying layer&apos;s</em>{' '}
              brightness control the top layer&apos;s opacity.&rdquo; It&apos;s
              the industry-standard way to make a tattoo mockup look real, but
              tuning its sliders by eye takes practice.
            </p>
            <p className="mb-4">
              inkPEEK builds the technique into the editor and{' '}
              <span className="font-semibold text-[#fafafa]">computes it per photo</span>:
            </p>
            <ul className="flex flex-col gap-2.5 mb-4">
              <li className="pl-4 border-l border-white/10">
                Using AI skin detection, it analyzes the{' '}
                <span className="font-semibold text-[#fafafa]">
                  brightness distribution of your skin under the design
                </span>.
              </li>
              <li className="pl-4 border-l border-white/10">
                Only the <span className="font-semibold text-[#fafafa]">brightest ~10%</span> of that skin —
                where light genuinely sheens — gets a soft ink fade.
              </li>
              <li className="pl-4 border-l border-white/10">
                Because it&apos;s anchored to <em>your photo&apos;s</em> distribution rather
                than absolute values, it adapts to any exposure and any skin tone.
              </li>
            </ul>
            <p>
              Combined with the default 80% ink opacity, this is what moves the
              design from &ldquo;sticker on skin&rdquo; to &ldquo;ink in skin.&rdquo;
            </p>
          </section>

          {/* 5. Using it in the editor */}
          <section id="how-to-use" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eafaf0] text-[#16a34a]">
                <SlidersHorizontal size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Using it in the editor
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-6">
              <ol className="flex flex-col gap-4 list-none flex-1">
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f19a3e]/15 text-sm font-bold text-[#f19a3e]">1</span>
                  <div>
                    <h3 className="font-semibold text-[#fafafa] mb-1">Blend toggle (On / Off)</h3>
                    <p className="text-sm">
                      Turns the luminance blending on. Flip it off and on once —
                      the difference tells you everything this guide is about.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f19a3e]/15 text-sm font-bold text-[#f19a3e]">2</span>
                  <div>
                    <h3 className="font-semibold text-[#fafafa] mb-1">Auto Apply</h3>
                    <p className="text-sm">
                      Runs the per-photo computation described above.{' '}
                      <span className="font-semibold text-[#fafafa]">For most previews this one button is all you need.</span>{' '}
                      Moved or resized the design? Press it again — the skin
                      underneath has changed.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f19a3e]/15 text-sm font-bold text-[#f19a3e]">3</span>
                  <div>
                    <h3 className="font-semibold text-[#fafafa] mb-1">The A·B·C·D slider</h3>
                    <p className="text-sm">
                      Manual fine-tuning, for when you want to drive it yourself —
                      try them yourself in the live demo at the top of this guide.
                    </p>
                  </div>
                </li>
              </ol>
              <figure className="w-full sm:w-56 shrink-0">
                <img
                  src="/guides/blend-panel.webp"
                  alt="The Blend panel in the inkPEEK editor — On/Off toggle, Auto Apply button, and the A, B, C, D slider handles"
                  loading="lazy"
                  className="w-full rounded-xl border border-white/10"
                />
                <figcaption className="mt-2 text-xs text-[#71717a] text-center">
                  The Blend panel in the editor.
                </figcaption>
              </figure>
            </div>
          </section>

          {/* 6. Tips */}
          <section id="tips" className={SECTION_BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff8ef] text-[#d97706]">
                <Lightbulb size={18} />
              </span>
              <h2 className="text-2xl font-bold text-[#fafafa]">
                Getting the best result
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TIPS.map((t) => (
                <div key={t.title} className="rounded-xl border border-white/10 bg-[#232329] p-5">
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{t.title}</h3>
                  <p className="text-sm">{t.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm">
              Sharing the result with your artist?{' '}
              <Link href="/preview/guides/show-your-artist" className="text-[#f19a3e] hover:underline">
                Here&apos;s exactly what to send
              </Link>
              .
            </p>
          </section>

          {/* 7. FAQ */}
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
              See the difference on your own skin
            </h2>
            <p className="mb-6 mx-auto max-w-xl">
              Upload a design, press Auto Apply once, and compare sticker versus
              ink with your own eyes.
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
                Get the size right too
                <ChevronRight size={14} />
              </Link>
              <Link
                href="/preview"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Preview by body part
                <ChevronRight size={14} />
              </Link>
            </div>
          </section>
        </RevealGroup>
      </main>
    </div>
  );
}
