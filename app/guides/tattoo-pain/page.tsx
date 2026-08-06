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
  Bone,
  Layers,
  Zap,
  Shield,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tattoo Pain Chart: How Much Does a Tattoo Hurt by Body Part — inkPEEK',
  description:
    'A tattoo pain guide by body part — what makes some spots hurt more, a relative pain chart from least to most painful, and tips to make your session easier.',
  alternates: { canonical: '/guides/tattoo-pain' },
  openGraph: {
    title: 'Tattoo Pain Chart: How Much Does a Tattoo Hurt by Body Part — inkPEEK',
    description:
      'What makes some spots hurt more, a relative pain chart from least to most painful, and tips to make your session easier.',
    url: '/guides/tattoo-pain',
    type: 'article',
  },
};

const SECTIONS = [
  { id: 'factors', nav: 'What affects pain' },
  { id: 'chart', nav: 'Pain by body part' },
  { id: 'feel', nav: 'How it feels' },
  { id: 'tips', nav: 'Easing the pain' },
  { id: 'faq', nav: 'FAQ' },
];

const SECTION_BOX = 'scroll-mt-24 rounded-2xl border border-white/10 bg-[#202025] p-6';

const FACTORS = [
  {
    icon: Bone,
    tint: '#fee2e2',
    fg: '#dc2626',
    title: 'Proximity to bone',
    body: 'Spots right over bone (ribs, shins, ankles) have little cushioning, so they hurt more.',
  },
  {
    icon: Layers,
    tint: '#e8f2ff',
    fg: '#2291ff',
    title: 'Skin thickness',
    body: 'Thin-skinned areas (ribs, top of the foot, hands, neck) feel the needle far more sharply.',
  },
  {
    icon: Zap,
    tint: '#f1ebfe',
    fg: '#7c3aed',
    title: 'Nerve density',
    body: 'Nerve-rich zones (inner elbow, back of the knee, armpit) deliver a sharper, jolting pain.',
  },
  {
    icon: Shield,
    tint: '#ecfdf3',
    fg: '#16a34a',
    title: 'Fat & muscle cushion',
    body: 'Fleshy, muscular areas (outer thigh, outer upper arm) are backed by padding and tend to hurt less.',
  },
];

const TIERS = [
  {
    label: 'Lower',
    color: '#16a34a',
    note: 'Fleshy, muscular areas with padding',
    parts: [
      ['Outer upper arm', 'Plenty of muscle — a popular first tattoo'],
      ['Outer forearm', 'Generally easy to sit through'],
      ['Outer thigh', 'Broad and cushioned, great for large pieces'],
      ['Calf', 'Muscular and manageable'],
    ],
  },
  {
    label: 'Moderate',
    color: '#d97706',
    note: 'Mostly fine, with a few tender spots',
    parts: [
      ['Shoulder / upper back', 'Manageable overall; tougher near the shoulder blade'],
      ['Bicep / lower arm', 'Average for most people'],
      ['Inner upper arm', 'A touch more sensitive than the outside'],
    ],
  },
  {
    label: 'Higher',
    color: '#ea580c',
    note: 'Close to bone, thin skin, or nerve-rich',
    parts: [
      ['Ribs', 'Thin skin over bone — famously painful'],
      ['Chest / sternum', 'A deep, resonating pain over bone'],
      ['Spine / center back', 'Sensitive along the bone'],
      ['Feet & ankles', 'Bone and skin sit close together'],
      ['Hands & fingers', 'Bone, nerves, and thin skin all at once'],
      ['Inner elbow / knee', 'Nerve-dense and jolting'],
      ['Neck', 'Thin skin and very sensitive'],
    ],
  },
  {
    label: 'Most intense',
    color: '#dc2626',
    note: 'Nerves and thin skin combined',
    parts: [
      ['Armpit', 'Among the most sensitive spots'],
      ['Groin / inner upper thigh', 'Thin skin and dense nerves'],
      ['Back of knee / inner elbow', 'Sharp, jolting sensation'],
      ['Fingers, head & face', 'Bone and nerves with almost no padding'],
    ],
  },
];

const FEEL = [
  {
    title: 'Lining (the outline)',
    body: 'A sharp, scratching sting as the needle traces the design.',
  },
  {
    title: 'Shading (the fill)',
    body: 'A hot, scraping sensation — usually more bearable than lining.',
  },
  {
    title: 'Over bone',
    body: 'A deep, vibrating ache where the needle works close to bone.',
  },
  {
    title: 'Later in the session',
    body: 'As adrenaline fades, the last stretch can feel tougher than the start.',
  },
];

const TIPS = [
  'Sleep well beforehand — fatigue makes you more sensitive to pain.',
  'Eat before your appointment to avoid dizziness or low blood sugar.',
  'Stay hydrated and go easy on caffeine.',
  'No alcohol — drinking beforehand increases bleeding and hinders healing.',
  'Book on a day when you feel good and rested.',
  'Ask for breaks — long sessions can be split up.',
  'Talk to your artist before using numbing cream — it has limits and isn’t right for every job.',
  'Breathe and relax — tensing up makes the pain feel worse.',
];

const FAQ = [
  {
    q: 'Where should I get my first tattoo?',
    a: 'Lower-pain spots like the outer upper arm, outer thigh, or calf are forgiving choices for a first tattoo.',
  },
  {
    q: 'Can I use numbing cream?',
    a: 'Check with your artist first. It has limits on how long and how well it works, and some artists advise against it for certain pieces.',
  },
  {
    q: 'Should I avoid the painful spots?',
    a: 'The pain is temporary; the tattoo is permanent. Prioritize the placement you actually want — just go in knowing what to expect.',
  },
  {
    q: 'Is it really unbearable?',
    a: 'Most people describe it as very manageable. It varies a lot by spot and person, so there’s no need to be scared off.',
  },
];

export default function TattooPainPage() {
  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <JsonLd
        data={articleJsonLd({
          path: '/guides/tattoo-pain',
          headline: 'Tattoo Pain Chart: How Much Does a Tattoo Hurt by Body Part',
          description:
            'A tattoo pain guide by body part — what makes some spots hurt more, a relative pain chart from least to most painful, and tips to make your session easier.',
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
            Tattoo Pain: How Much Does It Hurt by Body Part
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            &ldquo;Does it hurt?&rdquo; is the most common first-tattoo question. The honest
            answer is that it depends on the spot — and on you. Still, there&apos;s a clear
            logic to why some areas hurt more, and the relative differences between body
            parts are fairly well understood.
          </p>
          <p className="mt-3 text-sm text-[#71717a]">Published June 22, 2026 · Updated August 5, 2026</p>
        </div>

        {/* Disclaimer */}
        <div className="mb-12 flex gap-3 rounded-xl border border-[#f19a3e]/30 bg-[#f19a3e]/10 p-4">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#f19a3e]" />
          <p className="text-sm text-[#d4d4d8]">
            Pain is subjective. The rankings below are relative tendencies, not fixed scores
            — ribs might be bearable for one person while a forearm is tough for another.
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
              What determines tattoo pain
            </h2>
            <p className="mb-6">
              A handful of factors decide how much a given spot hurts. Knowing them helps you
              predict any area — not just the ones on the chart.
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
            <p className="mt-6 text-sm">
              On top of these: longer sessions add up, repeated passes over one spot sting
              more, and your rest, mood, and personal pain threshold all play a part.
            </p>
          </section>

          {/* 2. Pain chart */}
          <section id="chart" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              Pain by body part (relative)
            </h2>
            <p className="mb-6">
              From least to most painful. These are general tendencies — outer, fleshy,
              muscular areas hurt less, while bony, thin-skinned, nerve-rich, and inner spots
              hurt more.
            </p>
            <div className="flex flex-col gap-4">
              {TIERS.map((tier) => (
                <div
                  key={tier.label}
                  className="rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <div className="mb-3 flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: tier.color }}
                    />
                    <h3 className="font-bold text-[#fafafa]">{tier.label}</h3>
                    <span className="text-xs text-[#71717a]">— {tier.note}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {tier.parts.map(([name, why]) => (
                      <div key={name} className="flex flex-col">
                        <span className="text-sm font-semibold text-[#fafafa]">{name}</span>
                        <span className="text-xs text-[#a1a1aa]">{why}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. How it feels */}
          <section id="feel" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">What it actually feels like</h2>
            <p className="mb-6">
              Tattoo pain isn&apos;t one single sensation — it changes with the stage of the
              work and the part of the body.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEEL.map((item) => (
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

          {/* 4. Tips */}
          <section id="tips" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">How to make it easier</h2>
            <p className="mb-6">
              You can&apos;t remove the pain, but a few habits genuinely take the edge off.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TIPS.map((tip) => (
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

          {/* 5. FAQ */}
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
            <h2 className="text-2xl font-bold text-[#fafafa] mb-3">Now pick your spot</h2>
            <p className="mb-6 mx-auto max-w-xl text-[#a1a1aa]">
              Know the pain? The next step is placement. Drop your design onto a photo of the
              exact spot with inkPEEK to lock in the size and position with confidence.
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
                href="/about#placement"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Placement guide
                <ChevronRight size={14} />
              </Link>
              <Link
                href="/guides/tattoo-aftercare"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Aftercare guide
                <ChevronRight size={14} />
              </Link>
            </div>
          </section>
        </RevealGroup>
      </main>
    </div>
  );
}
