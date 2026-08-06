import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { ChevronLeft, ArrowRight } from 'lucide-react';
import { STYLE_INDEX, STYLE_VISUAL, getBuiltStyleSlugs } from '@/lib/tattoo-styles';
import { Reveal, RevealGroup } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Tattoo Styles — A Complete Guide to 9 Popular Styles | inkPEEK',
  description:
    'Explore the main tattoo styles — fine-line, blackwork, traditional, Japanese, geometric, and more. Compare their look, motifs, and best placements, then preview your favorite on your own body.',
  alternates: { canonical: '/tattoo-styles' },
  openGraph: {
    title: 'Tattoo Styles — A Complete Guide to 9 Popular Styles | inkPEEK',
    description:
      'Explore the main tattoo styles and compare their look, motifs, and best placements — then preview your favorite on your own body.',
    url: '/tattoo-styles',
    type: 'website',
  },
};

export default function TattooStylesIndexPage() {
  const styles = getBuiltStyleSlugs().map((slug) => ({
    slug,
    ...STYLE_INDEX[slug],
    visual: STYLE_VISUAL[slug],
  }));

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
        {/* Intro */}
        <div className="mb-10 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#fafafa]">
            Tattoo styles
          </h1>
          <p className="mt-3 text-base text-[#a1a1aa] leading-relaxed">
            The same idea can look completely different depending on the style
            it&apos;s drawn in — thin and delicate, bold and saturated, or
            somewhere in between. Browse the main tattoo styles below to see what
            sets each one apart, the motifs it suits, and where it sits best on
            the body. Found one you like? Preview it on your own skin with
            inkPEEK before you commit.
          </p>
        </div>

        {/* Style grid */}
        <RevealGroup
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          childClassName="grid"
          stagger={80}
        >
          {styles.map(({ slug, name, tagline, visual }) => {
            const Icon = visual?.icon;
            return (
              <Link
                key={slug}
                href={`/tattoo-styles/${slug}`}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#232329] p-5 transition-colors hover:border-white/25"
              >
                <div className="mb-2 flex items-center gap-2.5">
                  {Icon && (
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-lg"
                      style={{ backgroundColor: visual.tint, color: visual.fg }}
                    >
                      <Icon size={20} />
                    </span>
                  )}
                  <h2 className="font-bold text-[#fafafa]">{name}</h2>
                </div>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">{tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#f19a3e]">
                  View guide
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            );
          })}
        </RevealGroup>

        {/* CTA */}
        <Reveal>
        <section className="mt-12 rounded-2xl border border-white/10 bg-[#202025] p-8 text-center">
          <h2 className="mb-2 text-xl font-bold text-[#fafafa]">
            Found a style you like?
          </h2>
          <p className="mb-6 text-[#a1a1aa]">
            Upload a design and a photo to see how it looks on your body before
            you commit.
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 rounded-xl bg-[#f19a3e] px-8 py-3.5 text-sm font-bold text-[#053c5e] transition-colors hover:bg-[#e8882a]"
          >
            Start your preview
            <ArrowRight size={18} />
          </Link>
          <p className="mt-4 text-sm text-[#a1a1aa]">
            Free · No sign-up · No photos saved
          </p>
        </section>
        </Reveal>
      </main>
    </div>
  );
}
