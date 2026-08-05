import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LogoMark } from '@/components/Logo';
import { JsonLd, faqJsonLd } from '@/components/JsonLd';
import { PREVIEW_SPOTS, PREVIEW_SPOT_SLUGS } from '@/lib/preview-spots';
import { STYLE_INDEX } from '@/lib/tattoo-styles';
import { Reveal, RevealGroup } from '@/components/Reveal';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Camera,
  Activity,
  Palette,
  HelpCircle,
} from 'lucide-react';

type Params = { spot: string };

export function generateStaticParams() {
  return PREVIEW_SPOT_SLUGS.map((spot) => ({ spot }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { spot } = await params;
  const data = PREVIEW_SPOTS[spot];
  if (!data) return { title: 'Tattoo Preview — inkPEEK' };
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `/preview/${spot}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `/preview/${spot}`,
      type: 'website',
    },
  };
}

const BOX = 'rounded-2xl border border-white/10 bg-[#202025] p-6 sm:p-8';

export default async function PreviewSpotPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { spot } = await params;
  const data = PREVIEW_SPOTS[spot];
  if (!data) notFound();

  const others = PREVIEW_SPOT_SLUGS.filter((s) => s !== spot).map(
    (s) => PREVIEW_SPOTS[s],
  );

  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <JsonLd data={faqJsonLd(data.faq)} />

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
          All placements
        </Link>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f19a3e]">
            Tattoo preview
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[#fafafa]">
            {data.name} Tattoo Preview
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed">{data.intro}</p>
        </div>

        {/* Example + tool entry */}
        <Reveal className="mb-6">
        <section className={BOX}>
          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <div className="w-full sm:w-64 shrink-0 aspect-[3/4] overflow-hidden rounded-xl border border-white/10">
              <img
                src={data.image}
                alt={data.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 text-center sm:text-left">
              <h2 className="text-xl font-bold text-[#fafafa]">
                See your own design {data.inSentence}
              </h2>
              <p className="text-sm text-[#a1a1aa] leading-relaxed">
                This preview was made with inkPEEK. Upload your tattoo design and a
                photo of your {data.name.toLowerCase()} — the design is wrapped to
                your skin&apos;s depth and lighting, so you can judge size, angle,
                and placement before anything is permanent.
              </p>
              <div>
                <Link
                  href="/upload"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#f19a3e] px-8 py-3.5 text-sm font-bold text-[#053c5e] transition-colors hover:bg-[#e8882a]"
                >
                  Start your {data.name.toLowerCase()} preview
                  <ArrowRight size={18} />
                </Link>
                <p className="mt-3 text-xs text-[#a1a1aa]">
                  Free · No sign-up · No photos saved
                </p>
              </div>
            </div>
          </div>
        </section>
        </Reveal>

        <RevealGroup className="flex flex-col gap-6 text-[#a1a1aa] leading-relaxed">
          {/* Photo tips */}
          <section className={BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#2291ff]">
                <Camera size={18} />
              </span>
              <h2 className="text-xl font-bold text-[#fafafa]">
                How to photograph your {data.name.toLowerCase()} for an accurate
                preview
              </h2>
            </div>
            <ul className="flex flex-col gap-2.5">
              {data.photoTips.map((tip) => (
                <li key={tip} className="pl-4 border-l border-white/10 text-sm">
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          {/* Know the area */}
          <section className={BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fee2e2] text-[#dc2626]">
                <Activity size={18} />
              </span>
              <h2 className="text-xl font-bold text-[#fafafa]">
                Before you commit: the {data.name.toLowerCase()} as a tattoo spot
              </h2>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#232329] p-5 mb-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#a1a1aa]">
                Pain level: {data.pain.level}
              </div>
              <p className="mt-1 text-sm">{data.pain.note}</p>
              <Link
                href="/guides/tattoo-pain"
                className="mt-2 inline-flex items-center gap-1 text-sm text-[#f19a3e] hover:underline"
              >
                Full pain chart by body part
                <ChevronRight size={14} />
              </Link>
            </div>
            <div className="mb-2 flex items-center gap-2">
              <Palette size={16} className="text-[#7c3aed]" />
              <h3 className="font-semibold text-[#fafafa]">
                Styles that work well here
              </h3>
            </div>
            <ul className="flex flex-col gap-2">
              {data.styles.map(({ slug, reason }) => {
                const style = STYLE_INDEX[slug];
                if (!style) return null;
                return (
                  <li key={slug} className="text-sm">
                    <Link
                      href={`/tattoo-styles/${slug}`}
                      className="font-semibold text-[#f19a3e] hover:underline"
                    >
                      {style.name}
                    </Link>{' '}
                    — {reason}
                  </li>
                );
              })}
            </ul>
          </section>

          {/* FAQ */}
          <section className={BOX}>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff3e6] text-[#f19a3e]">
                <HelpCircle size={18} />
              </span>
              <h2 className="text-xl font-bold text-[#fafafa]">
                {data.name} preview FAQ
              </h2>
            </div>
            <div className="flex flex-col gap-3">
              {data.faq.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <h3 className="mb-1.5 font-semibold text-[#fafafa]">{item.q}</h3>
                  <p className="text-sm">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Other placements */}
          <section>
            <h2 className="mb-4 text-xl font-bold text-[#fafafa]">
              Preview on other placements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/preview/${o.slug}`}
                  className="group rounded-xl border border-white/10 bg-[#232329] p-5 transition-colors hover:border-white/25"
                >
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{o.name}</h3>
                  <p className="text-sm text-[#a1a1aa]">
                    {o.name} tattoo preview
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </RevealGroup>
      </main>
    </div>
  );
}
