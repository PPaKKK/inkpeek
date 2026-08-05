import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import {
  Drill,
  Droplets,
  Eraser,
  ScanLine,
  Sparkles,
  Contrast,
  UserX,
  Gift,
  ShieldCheck,
  Layers,
  Activity,
  Wallet,
  ArrowRight,
} from 'lucide-react';
import { Faq } from '@/components/Faq';
import { HeroMockup } from '@/components/HeroMockup';
import { Reveal } from '@/components/Reveal';
import {
  STYLE_INDEX,
  STYLE_VISUAL,
  getBuiltStyleSlugs,
} from '@/lib/tattoo-styles';
import { PREVIEW_SPOTS, PREVIEW_SPOT_SLUGS, PREVIEW_GUIDES } from '@/lib/preview-spots';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function LandingPage() {
  const styles = getBuiltStyleSlugs().map((slug) => ({
    slug,
    ...STYLE_INDEX[slug],
    visual: STYLE_VISUAL[slug],
  }));

  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="text-lg font-extrabold tracking-tight text-[#fafafa]"
        >
          <LogoMark />ink<span className="text-[#f19a3e]">PEEK</span>
        </Link>
        <nav className="flex items-center gap-5 sm:gap-7 text-xs">
          <Link
            href="/preview"
            className="text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
          >
            Preview
          </Link>
          <Link
            href="/tattoo-styles"
            className="text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
          >
            Styles
          </Link>
          <Link
            href="/guides"
            className="text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
          >
            Guides
          </Link>
          <Link
            href="/upload"
            className="font-bold text-[#fafafa] hover:text-[#f19a3e] transition-colors"
          >
            Start →
          </Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col">
        {/* Hero */}
        <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 relative overflow-hidden">

          {/* Floating card — left (tattoo design) */}
          <div className="absolute left-[6%] top-[60%] -translate-y-1/2 -rotate-6 hidden lg:block pointer-events-none select-none">
            <div className="w-56 h-56 bg-white rounded-2xl shadow-lg overflow-hidden border border-[#e5e5e5]">
              <img
                src="/float-left.png"
                alt="Hannya mask tattoo design"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Floating card — right (tattoo) */}
          <div className="absolute right-[6%] top-1/2 -translate-y-1/2 rotate-6 hidden lg:block pointer-events-none select-none">
            <div className="w-44 h-[254px] bg-white rounded-2xl shadow-lg overflow-hidden border border-[#e5e5e5]">
              <img
                src="/tatoo.avif"
                alt="Tattoo example"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Floating card — bottom-right (butterfly sketch), tilted counterclockwise */}
          <div className="absolute right-[7%] bottom-[6%] -rotate-12 hidden lg:block pointer-events-none select-none">
            <div className="w-48 h-64 bg-white rounded-2xl shadow-lg overflow-hidden border border-[#e5e5e5]">
              <img
                src="/float-right.jpeg"
                alt="Butterfly tattoo sketch"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="max-w-2xl w-full flex flex-col items-center gap-6 relative z-10">
            <h1 className="flex items-center justify-center gap-3 text-5xl sm:text-6xl text-[#fafafa] leading-tight">
              <span className="flex items-center gap-2 shrink-0 text-[#f19a3e]">
                <Drill size={42} strokeWidth={2.5} />
                <Droplets size={42} strokeWidth={2.5} />
              </span>
              tattoo preview
            </h1>

            <p className="text-sm text-[#a1a1aa] leading-relaxed max-w-sm text-center">
              See exactly how your tattoo looks on your skin before committing.
              Upload, place, and preview — in seconds. No sign-up required.
            </p>

            <Link
              href="/upload"
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 bg-[#f19a3e] text-[#053c5e] text-sm font-bold rounded-xl hover:bg-[#e8882a] transition-colors"
            >
              + Start
            </Link>

            {/* Hero visual — app-window mockup with a before/after slider */}
            <HeroMockup />
          </div>
        </section>

        {/* Trust strip */}
        <section className="px-6 py-6">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-3">
            {[
              { icon: UserX, label: 'No sign-up', color: '#f19a3e' },
              { icon: Gift, label: 'Free to use', color: '#4ade80' },
              { icon: ShieldCheck, label: 'No photos saved', color: '#a78bfa' },
              { icon: Layers, label: 'AI depth-aware preview', color: '#f472b6' },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2"
              >
                <Icon
                  size={18}
                  strokeWidth={2.5}
                  className="shrink-0"
                  style={{
                    color,
                    filter: `drop-shadow(0 0 3px ${color})`,
                  }}
                />
                <span className="text-sm font-bold text-[#fafafa]">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Preview by body part — the tool is the site; lead with it */}
        <section className="px-6 py-28">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="flex flex-col items-center gap-4 text-center mb-14">
                <h2 className="text-4xl sm:text-5xl text-[#fafafa]">
                  Preview by body part
                </h2>
                <p className="text-base sm:text-lg text-[#a1a1aa] leading-relaxed max-w-lg">
                  The same design reads differently on every placement. Pick the
                  spot you&apos;re considering — photo tips, pain notes, and a real
                  preview example for each.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {PREVIEW_SPOT_SLUGS.map((slug, i) => {
                const spot = PREVIEW_SPOTS[slug];
                return (
                  <Reveal key={slug} delay={i * 80} className="grid">
                    <Link
                      href={`/preview/${slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#232329] transition-colors hover:border-white/25"
                    >
                      <div className="aspect-[3/4] overflow-hidden">
                        <img
                          src={spot.image}
                          alt={spot.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-[#fafafa]">{spot.name}</h3>
                        <p className="text-xs text-[#a1a1aa]">
                          {spot.name} tattoo preview
                        </p>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>

            {/* Tool-usage guides — surfaced with the tool, not with the general guides */}
            <Reveal className="mt-6 flex flex-col gap-4">
              {PREVIEW_GUIDES.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 rounded-2xl border border-white/10 bg-[#232329] p-6 transition-colors hover:border-white/25"
                >
                  <div className="flex-1">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#f19a3e]">
                      Guide
                    </p>
                    <h3 className="mb-1 text-lg font-bold text-[#fafafa]">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-[#a1a1aa] leading-relaxed">
                      {guide.blurb}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-[#f19a3e]">
                    Read guide
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </Reveal>

            <div className="mt-8 text-center">
              <Link
                href="/preview"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#f19a3e] hover:text-[#f8b86e] transition-colors"
              >
                All placements
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Why preview first */}
        <section className="px-6 py-28">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <h2 className="text-4xl sm:text-5xl text-[#fafafa] text-center mb-14">
                Why preview first?
              </h2>
            </Reveal>

            <Reveal className="flex flex-col gap-7 text-lg leading-relaxed text-[#a1a1aa]">
              <p className="text-xl sm:text-2xl font-bold text-[#fafafa]">
                Imagination and reality rarely match.
              </p>

              <p>
                A tattoo stays with you for life. Picturing a design in your
                head — &ldquo;this would look great right here&rdquo; — is very
                different from how it actually sits on your skin. A drawing on
                paper is flat, but your body is curved, catching light and
                shadow, and the same design reads completely differently on a
                forearm than on a wrist.
              </p>

              <p>
                That gap is where regret comes from. Size, angle, and placement
                are hard to judge until the design is actually on your body — and
                once it&apos;s there, changing your mind is costly. Cover-ups and
                laser removal take time, money, and more than a little pain,
                usually across several sessions. Deciding carefully the first
                time is by far the cheapest option.
              </p>

              <p>
                Previewing first turns guesswork into a decision. You can settle
                on style, size, and placement with confidence, filter out impulse
                choices, and walk into your appointment able to show your artist
                exactly what you mean.
              </p>

              <p>
                <span className="font-bold text-[#fafafa]">inkPEEK</span>{' '}
                is built for that moment right before the needle. Put your design
                on
                a photo of your own body and see how it really looks — before
                it&apos;s permanent.
              </p>
            </Reveal>
          </div>
        </section>

        {/* How it works */}
        <section className="px-6 py-28">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="flex flex-col items-center gap-4 text-center mb-14">
                <h2 className="text-4xl sm:text-5xl text-[#fafafa]">
                  How it works
                </h2>
                <p className="text-base sm:text-lg text-[#a1a1aa] leading-relaxed max-w-lg">
                  Not a flat sticker. inkPEEK reads the depth, light, and shadow of
                  your photo and wraps the design to your skin.
                </p>
              </div>
            </Reveal>
            <Reveal className="grid divide-x divide-y divide-white/10 border border-white/10 bg-[#232329] sm:grid-cols-2">
              {[
                {
                  icon: Eraser,
                  title: 'Background removal',
                  desc: 'Your design is cut out automatically, leaving clean lines ready to place — no manual masking.',
                },
                {
                  icon: ScanLine,
                  title: 'Depth estimation',
                  desc: 'AI reads the contours of your body photo — where the skin curves and where light falls.',
                },
                {
                  icon: Sparkles,
                  title: 'Curve-aware compositing',
                  desc: 'The design is wrapped to that shape and angle, so it looks inked into the skin, not pasted on top.',
                },
                {
                  icon: Contrast,
                  title: 'Light & shadow blending',
                  desc: "The design blends with your skin's natural highlights and shadows — like real ink reacting to light — so it sits in the skin, not just on its surface.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex flex-col gap-4 p-10 sm:p-12">
                  <div className="flex items-start gap-3">
                    <Icon
                      size={28}
                      strokeWidth={2.5}
                      className="text-[#f19a3e] shrink-0"
                    />
                    <p className="text-lg font-bold text-[#fafafa]">{title}</p>
                  </div>
                  <p className="text-sm text-[#a1a1aa] leading-relaxed">{desc}</p>
                </div>
              ))}
            </Reveal>
            <Reveal>
              <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed text-center max-w-2xl mx-auto mt-10">
                Under the hood, inkPEEK combines depth estimation, background
                removal, and luminance-based blending — which is why your design
                looks engraved into your skin rather than stuck on top. Your photos
                are processed securely and aren&apos;t stored by inkPEEK.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Example previews */}
        <section className="px-6 py-28">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="flex flex-col items-center gap-4 text-center mb-14">
                <h2 className="text-4xl sm:text-5xl text-[#fafafa]">
                  See it on real skin
                </h2>
                <p className="text-base sm:text-lg text-[#a1a1aa] leading-relaxed max-w-lg">
                  Real previews made with inkPEEK — different body parts, different
                  styles.
                </p>
              </div>
            </Reveal>
            <Reveal className="flex justify-center gap-3 sm:gap-5 overflow-x-auto lg:overflow-visible pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {[
                {
                  src: '/examples/ex-shoulder.jpg',
                  label: 'Shoulder',
                  tilt: 'lg:[transform:perspective(1100px)_rotateY(-22deg)_translateZ(-80px)_translateY(16px)]',
                  hover: 'lg:hover:[transform:perspective(1100px)_rotateY(0deg)_translateZ(0px)_translateY(0px)_scale(1.05)]',
                },
                {
                  src: '/examples/ex-forearm.jpg',
                  label: 'Forearm',
                  tilt: 'lg:[transform:perspective(1100px)_rotateY(-8deg)_translateZ(-14px)]',
                  hover: 'lg:hover:[transform:perspective(1100px)_rotateY(0deg)_translateZ(0px)_translateY(-22px)_scale(1.05)]',
                },
                {
                  src: '/examples/ex-thigh.jpg',
                  label: 'Thigh',
                  tilt: 'lg:[transform:perspective(1100px)_rotateY(8deg)_translateZ(-14px)]',
                  hover: 'lg:hover:[transform:perspective(1100px)_rotateY(0deg)_translateZ(0px)_translateY(-22px)_scale(1.05)]',
                },
                {
                  src: '/examples/ex-back.jpg',
                  label: 'Back',
                  tilt: 'lg:[transform:perspective(1100px)_rotateY(22deg)_translateZ(-80px)_translateY(16px)]',
                  hover: 'lg:hover:[transform:perspective(1100px)_rotateY(0deg)_translateZ(0px)_translateY(0px)_scale(1.05)]',
                },
              ].map(({ src, label, tilt, hover }) => (
                <div
                  key={src}
                  className={`group relative shrink-0 w-44 sm:w-52 lg:w-56 aspect-[3/4] overflow-hidden rounded-2xl [clip-path:inset(0px_round_1rem)] border border-white/10 bg-[#161619] shadow-xl transition-transform duration-500 ${tilt} ${hover}`}
                >
                  <img
                    src={src}
                    alt={`Tattoo preview on a ${label.toLowerCase()}`}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    {label}
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Tattoo styles */}
        <section id="styles" className="px-6 py-28">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="flex flex-col items-center gap-4 text-center mb-14">
                <h2 className="text-4xl sm:text-5xl text-[#fafafa]">
                  Tattoo styles
                </h2>
                <p className="text-base sm:text-lg text-[#a1a1aa] leading-relaxed max-w-lg">
                  Not sure what look you want? Explore the main styles, then
                  preview your favorite on your own skin.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {styles.map(({ slug, name, tagline, visual }, i) => {
                const Icon = visual?.icon;
                return (
                  <Reveal key={slug} delay={(i % 3) * 80} className="grid">
                  <Link
                    href={`/tattoo-styles/${slug}`}
                    className="group flex flex-col rounded-2xl border border-white/10 bg-[#232329] p-5 transition-colors hover:border-white/25"
                  >
                    <div className="mb-2 flex items-center gap-2.5">
                      {Icon && (
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: visual.tint,
                            color: visual.fg,
                          }}
                        >
                          <Icon size={20} />
                        </span>
                      )}
                      <h3 className="font-bold text-[#fafafa]">{name}</h3>
                    </div>
                    <p className="text-sm text-[#a1a1aa] leading-relaxed">
                      {tagline}
                    </p>
                  </Link>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/tattoo-styles"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#f19a3e] hover:text-[#f8b86e] transition-colors"
              >
                Browse all styles
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Guides */}
        <section className="px-6 py-28">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="flex flex-col items-center gap-4 text-center mb-14">
                <h2 className="text-4xl sm:text-5xl text-[#fafafa]">Tattoo guides</h2>
                <p className="text-base sm:text-lg text-[#a1a1aa] leading-relaxed max-w-lg">
                  Honest, practical reads to help you prepare for a tattoo and care
                  for it for life.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  href: '/guides/tattoo-aftercare',
                  icon: Droplets,
                  title: 'Aftercare',
                  blurb: 'Heal a new tattoo through every stage.',
                },
                {
                  href: '/guides/tattoo-pain',
                  icon: Activity,
                  title: 'Pain by body part',
                  blurb: 'What hurts more, and how to prepare.',
                },
                {
                  href: '/guides/tattoo-removal-coverup',
                  icon: Eraser,
                  title: 'Removal & cover-up',
                  blurb: 'Your options if you change your mind.',
                },
                {
                  href: '/guides/tattoo-cost',
                  icon: Wallet,
                  title: 'Cost',
                  blurb: 'What actually sets the price.',
                },
              ].map(({ href, icon: Icon, title, blurb }, i) => (
                <Reveal key={href} delay={i * 80} className="grid">
                  <Link
                    href={href}
                    className="group flex flex-col rounded-2xl border border-white/10 bg-[#232329] p-5 transition-colors hover:border-white/25"
                  >
                    <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#f19a3e]/15 text-[#f19a3e]">
                      <Icon size={20} />
                    </span>
                    <h3 className="mb-1 font-bold text-[#fafafa]">{title}</h3>
                    <p className="text-sm text-[#a1a1aa] leading-relaxed">{blurb}</p>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/guides"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#f19a3e] hover:text-[#f8b86e] transition-colors"
              >
                Browse all guides
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <Reveal>
          <Faq />
        </Reveal>

        {/* Bottom CTA */}
        <section className="px-6 py-20 text-center">
          <Reveal className="max-w-md mx-auto flex flex-col items-center gap-6">
            <p className="text-2xl font-extrabold text-[#fafafa]">
              Ready to see it on your skin?
            </p>
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#f19a3e] text-[#053c5e] text-sm font-bold rounded-xl hover:bg-[#e8882a] transition-colors"
            >
              + Start
            </Link>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
