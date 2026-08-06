import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { notFound } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Gauge,
  BookOpen,
  PenLine,
  Tag,
  MapPin,
  Clock,
  Check,
  AlertTriangle,
  Layers,
  HelpCircle,
} from 'lucide-react';
import { JsonLd, faqJsonLd } from '@/components/JsonLd';
import type { LucideIcon } from 'lucide-react';
import {
  STYLE_INDEX,
  STYLE_VISUAL,
  getStyleDetail,
  getBuiltStyleSlugs,
} from '@/lib/tattoo-styles';
import { RevealGroup } from '@/components/Reveal';

type Params = { slug: string };

export function generateStaticParams() {
  return getBuiltStyleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const style = getStyleDetail(slug);
  if (!style) return { title: 'Tattoo styles — inkPEEK' };
  return {
    title: `${style.name} tattoos — style guide | inkPEEK`,
    description: style.tagline,
    alternates: { canonical: `/tattoo-styles/${slug}` },
    openGraph: {
      title: `${style.name} tattoos — style guide | inkPEEK`,
      description: style.tagline,
      url: `/tattoo-styles/${slug}`,
      type: 'article',
    },
  };
}

const BOX = 'rounded-2xl border border-white/10 bg-[#202025] p-6 sm:p-8';

function SectionHead({
  icon: Icon,
  tint,
  fg,
  children,
}: {
  icon: LucideIcon;
  tint: string;
  fg: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg"
        style={{ backgroundColor: tint, color: fg }}
      >
        <Icon size={18} />
      </span>
      <h2 className="text-xl font-bold text-[#fafafa]">{children}</h2>
    </div>
  );
}

export default async function TattooStylePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const style = getStyleDetail(slug);
  if (!style) notFound();

  const related = style.related
    .map((s) => ({ slug: s, ...STYLE_INDEX[s] }))
    .filter((s) => s.name);

  const visual = STYLE_VISUAL[style.slug];
  const HeroIcon = visual?.icon;

  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      {style.faq && <JsonLd data={faqJsonLd(style.faq)} />}

      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-[#fafafa]">
          <LogoMark />ink<span className="text-[#f19a3e]">PEEK</span>
        </Link>
        <Link
          href="/tattoo-styles"
          className="flex items-center gap-1 text-sm text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
        >
          <ChevronLeft size={16} />
          Back to styles
        </Link>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="mb-6">
          <div className="mb-4 flex items-center gap-3">
            {HeroIcon && (
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{ backgroundColor: visual.tint, color: visual.fg }}
              >
                <HeroIcon size={26} />
              </span>
            )}
            <span className="rounded-full border border-white/10 bg-[#232329] px-3 py-1 text-xs text-[#a1a1aa]">
              {style.era}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-[#fafafa]">{style.name} tattoos</h1>
          <p className="mt-2 text-base text-[#a1a1aa]">{style.tagline}</p>
        </div>

        {/* Real preview in this style (slot — renders once the shot exists) */}
        {style.image && (
          <figure className="mb-6">
            <img
              src={style.image.src}
              alt={style.image.alt}
              loading="lazy"
              className="w-full rounded-2xl border border-white/10"
            />
            <figcaption className="mt-2 text-xs text-[#71717a] text-center">
              {style.image.caption}
            </figcaption>
          </figure>
        )}

        <RevealGroup className="flex flex-col gap-6">
          {/* At a glance — visual gauges */}
          <section className={BOX}>
            <SectionHead icon={Gauge} tint="#fff3e6" fg="#f19a3e">
              At a glance
            </SectionHead>
            <div className="flex flex-col gap-3">
              {style.meters.map((m) => (
                <div key={m.label} className="flex items-center gap-3">
                  <span className="w-20 shrink-0 text-sm text-[#a1a1aa]">{m.label}</span>
                  <div className="flex gap-1.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className={`h-2.5 w-2.5 rounded-full ${
                          i < m.value ? 'bg-[#f19a3e]' : 'bg-white/15'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#a1a1aa]">{m.caption}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {style.facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-white/10 bg-[#232329] p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-[#a1a1aa]">
                    {f.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#fafafa]">{f.value}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Overview */}
          <section className={BOX}>
            <SectionHead icon={BookOpen} tint="#e8f2ff" fg="#2291ff">
              Overview
            </SectionHead>
            <div className="text-[#a1a1aa] leading-relaxed">
              {style.overview.split('\n\n').map((p, i) => (
                <p key={i} className={i > 0 ? 'mt-3' : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* Visual characteristics */}
          <section className={BOX}>
            <SectionHead icon={PenLine} tint="#f1ebfe" fg="#7c3aed">
              Visual characteristics
            </SectionHead>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {style.visual.map((v) => (
                <div key={v.title} className="rounded-xl border border-white/10 bg-[#232329] p-5">
                  <div className="mb-1 flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: '#7c3aed' }}
                    />
                    <h3 className="font-semibold text-[#fafafa]">{v.title}</h3>
                  </div>
                  <p className="text-sm text-[#a1a1aa] leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Common motifs */}
          <section className={BOX}>
            <SectionHead icon={Tag} tint="#fce7f3" fg="#db2777">
              Common motifs
            </SectionHead>
            <div className="flex flex-wrap gap-2">
              {style.motifs.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-white/10 bg-[#232329] px-3 py-1.5 text-sm text-[#a1a1aa]"
                >
                  {m}
                </span>
              ))}
            </div>
          </section>

          {/* Best placements */}
          <section className={BOX}>
            <SectionHead icon={MapPin} tint="#eafaf0" fg="#16a34a">
              Best placements
            </SectionHead>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {style.placements.map((p) => (
                <div key={p.area} className="rounded-xl border border-white/10 bg-[#232329] p-4">
                  <div className="mb-0.5 flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#16a34a]" />
                    <h3 className="font-semibold text-[#fafafa]">{p.area}</h3>
                  </div>
                  <p className="text-sm text-[#a1a1aa] leading-relaxed">{p.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How it ages */}
          <section className={BOX}>
            <SectionHead icon={Clock} tint="#fff8ef" fg="#d97706">
              How it ages
            </SectionHead>
            <div className="rounded-xl border border-[#d97706]/30 bg-[#d97706]/10 p-5 text-sm text-[#e6b277] leading-relaxed">
              {style.aging}
            </div>
          </section>

          {/* Is it right for you? */}
          <section className={BOX}>
            <SectionHead icon={Layers} tint="#e6f7f5" fg="#0d9488">
              Is it right for you?
            </SectionHead>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#16a34a]/30 bg-[#16a34a]/10 p-5">
                <h3 className="mb-3 font-semibold text-[#4ade80]">Good for</h3>
                <ul className="flex flex-col gap-2">
                  {style.goodFor.map((g) => (
                    <li key={g} className="flex gap-2 text-sm text-[#a1a1aa]">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#16a34a]" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#d97706]/30 bg-[#d97706]/10 p-5">
                <h3 className="mb-3 font-semibold text-[#fbbf24]">Think twice if</h3>
                <ul className="flex flex-col gap-2">
                  {style.considerIf.map((c) => (
                    <li key={c} className="flex gap-2 text-sm text-[#a1a1aa]">
                      <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#d97706]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Style-specific FAQ */}
          {style.faq && (
            <section className={BOX}>
              <SectionHead icon={HelpCircle} tint="#fff3e6" fg="#f19a3e">
                {style.name} FAQ
              </SectionHead>
              <div className="flex flex-col gap-3">
                {style.faq.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-xl border border-white/10 bg-[#232329] p-5"
                  >
                    <h3 className="mb-1.5 font-semibold text-[#fafafa]">{item.q}</h3>
                    <p className="text-sm text-[#a1a1aa] leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related styles */}
          {related.length > 0 && (
            <section>
              <h2 className="mb-4 text-xl font-bold text-[#fafafa]">Related styles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((r) => {
                  const rv = STYLE_VISUAL[r.slug];
                  const RIcon = rv?.icon;
                  return (
                    <Link
                      key={r.slug}
                      href={`/tattoo-styles/${r.slug}`}
                      className="group rounded-xl border border-white/10 bg-[#232329] p-5 transition-colors hover:border-white/25"
                    >
                      <div className="mb-2 flex items-center gap-2.5">
                        {RIcon && (
                          <span
                            className="flex h-8 w-8 items-center justify-center rounded-lg"
                            style={{ backgroundColor: rv.tint, color: rv.fg }}
                          >
                            <RIcon size={18} />
                          </span>
                        )}
                        <h3 className="font-semibold text-[#fafafa]">{r.name}</h3>
                      </div>
                      <p className="text-sm text-[#a1a1aa]">{r.tagline}</p>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* CTA — style-specific preview advice when available */}
          <section className={`${BOX} text-center`}>
            <h2 className="mb-2 text-xl font-bold text-[#fafafa]">
              See {style.name} on your own body
            </h2>
            <p className="mb-6 mx-auto max-w-xl text-[#a1a1aa]">
              {style.previewTip
                ? style.previewTip.text
                : 'Upload a design and a photo to preview how it looks before you commit.'}
            </p>
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f19a3e] px-8 py-3.5 text-sm font-bold text-[#053c5e] transition-colors hover:bg-[#e8882a]"
            >
              Start your preview
              <ArrowRight size={18} />
            </Link>
            {style.previewTip && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
                {style.previewTip.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
                  >
                    {l.label}
                    <ChevronRight size={14} />
                  </Link>
                ))}
              </div>
            )}
            <p className="mt-4 text-sm text-[#a1a1aa]">Free · No sign-up · No photos saved</p>
          </section>
        </RevealGroup>
      </main>
    </div>
  );
}
