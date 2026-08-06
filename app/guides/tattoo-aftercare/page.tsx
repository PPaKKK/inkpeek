import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { JsonLd, articleJsonLd, faqJsonLd } from '@/components/JsonLd';
import { RevealGroup } from '@/components/Reveal';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Droplets,
  Sun,
  AlertTriangle,
  CalendarClock,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tattoo Aftercare: How to Heal a New Tattoo — inkPEEK',
  description:
    'A step-by-step tattoo aftercare guide — how to clean, moisturize, and protect a new tattoo through every healing stage, plus the warning signs of infection.',
  alternates: { canonical: '/guides/tattoo-aftercare' },
  openGraph: {
    title: 'Tattoo Aftercare: How to Heal a New Tattoo — inkPEEK',
    description:
      'How to clean, moisturize, and protect a new tattoo through every healing stage, plus the warning signs of infection.',
    url: '/guides/tattoo-aftercare',
    type: 'article',
  },
};

const SECTIONS = [
  { id: 'first-48', nav: 'First 48 hours' },
  { id: 'healing', nav: 'Healing' },
  { id: 'long-term', nav: 'Long-term' },
  { id: 'warning', nav: 'Warning signs' },
  { id: 'timeline', nav: 'Timeline' },
  { id: 'faq', nav: 'FAQ' },
];

const SECTION_BOX = 'scroll-mt-24 rounded-2xl border border-white/10 bg-[#202025] p-6';

const FIRST_48 = [
  {
    title: 'When to remove the wrap',
    body: "Follow your artist's instructions. A standard wrap usually comes off within a few hours to a day; second-skin film can stay on for several days.",
  },
  {
    title: 'The first wash',
    body: 'With freshly washed hands, use lukewarm water and a mild, fragrance-free soap. Be gentle — don’t scrub.',
  },
  {
    title: 'Drying',
    body: 'Pat dry with a clean paper towel. Skip cloth towels — they can harbor bacteria and lint.',
  },
  {
    title: 'A little oozing is normal',
    body: 'Some plasma, light bleeding, and mild swelling in the first day or two is completely expected.',
  },
];

const AVOID = [
  'Soaking the area — pools, the ocean, baths, saunas',
  'Direct sun and tanning',
  'Tight clothing or anything that rubs the area',
  'Heavy sweating (adjust workouts by area and intensity)',
];

const LONG_TERM = [
  {
    title: 'Sunscreen is the most important thing',
    body: 'UV light fades ink over time. Apply SPF whenever the healed area is exposed to the sun.',
  },
  {
    title: 'Keep moisturizing',
    body: 'Consistent hydration keeps your skin and the color looking healthy for years.',
  },
  {
    title: 'Mind high-wear spots',
    body: 'High-friction areas like hands and feet, major weight changes, and frequent sun can all affect a tattoo over the long run.',
  },
];

const WARNING = [
  'Redness, swelling, warmth, or pain that gets worse over time',
  'Pus, thick discharge, or a bad smell',
  'Fever',
  'A spreading rash or intense itching (a possible allergic reaction)',
];

const TIMELINE = [
  { when: 'Days 1–3', state: 'Oozing, swelling', key: 'First wash, handle gently' },
  { when: 'Days 4–14', state: 'Scabbing, flaking, itching', key: 'No scratching, keep moisturized' },
  { when: 'Weeks 2–4', state: 'Surface healed', key: 'Ease back into normal life' },
  { when: 'Up to a few months', state: 'Fully settled underneath', key: 'Keep up sunscreen & moisturizer' },
];

const FAQ = [
  {
    q: 'When do I take the wrap off?',
    a: 'Follow your artist — usually a few hours to a day for a standard wrap, and several days for second-skin film.',
  },
  {
    q: 'Can I peel the scabs?',
    a: 'Never. Let them fall off on their own — picking pulls out ink and can leave scars.',
  },
  {
    q: 'When can I swim or work out?',
    a: "Generally once it's fully healed (around two weeks or more). Hold off on soaking activities the longest.",
  },
  {
    q: 'The color looks dull — is that bad?',
    a: "No. That's temporary flaking during healing. The color sharpens up once the tattoo is healed.",
  },
  {
    q: 'What lotion should I use?',
    a: 'A mild, fragrance- and dye-free product. If your artist recommended a specific one, use that first.',
  },
];

export default function TattooAftercarePage() {
  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <JsonLd
        data={articleJsonLd({
          path: '/guides/tattoo-aftercare',
          headline: 'Tattoo Aftercare: How to Heal a New Tattoo',
          description:
            'A step-by-step tattoo aftercare guide — how to clean, moisturize, and protect a new tattoo through every healing stage, plus the warning signs of infection.',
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
            Tattoo Aftercare: How to Heal a New Tattoo
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            A fresh tattoo is essentially an open wound. The first two to four weeks of
            care decide how well the ink settles into your skin. Look after it well and the
            colors heal crisp and vivid; neglect it and you risk fading, blurring, or
            infection.
          </p>
          <p className="mt-3 text-sm text-[#71717a]">Published June 22, 2026 · Updated August 5, 2026</p>
        </div>

        {/* Disclaimer */}
        <div className="mb-12 flex gap-3 rounded-xl border border-[#f19a3e]/30 bg-[#f19a3e]/10 p-4">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#f19a3e]" />
          <p className="text-sm text-[#d4d4d8]">
            Every artist recommends slightly different aftercare. Always follow your tattoo
            artist&apos;s instructions first. This guide is general information, not medical
            advice.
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
          {/* 1. First 24-48 hours */}
          <section id="first-48" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              The first 24&ndash;48 hours
            </h2>
            <p className="mb-6">
              This is the most delicate window. Your tattoo is a fresh wound, so keep it
              clean and handle it as little as possible.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FIRST_48.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <div className="mb-1.5 flex items-center gap-2.5">
                    <Droplets size={18} className="shrink-0 text-[#2291ff]" />
                    <h3 className="font-semibold text-[#fafafa]">{item.title}</h3>
                  </div>
                  <p className="text-sm text-[#a1a1aa]">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Healing */}
          <section id="healing" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              Healing (about 1&ndash;2 weeks)
            </h2>
            <p className="mb-6">
              As the skin recovers it will scab, flake, and itch. That&apos;s normal — your
              job is to keep it clean, lightly moisturized, and undisturbed.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#232329] p-5">
                <h3 className="mb-1 font-semibold text-[#fafafa]">Moisturize lightly</h3>
                <p className="text-sm text-[#a1a1aa]">
                  Apply a thin layer of fragrance-free lotion or ointment 2&ndash;3 times a
                  day. Too thick and the skin can&apos;t breathe, which slows healing.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#232329] p-5">
                <h3 className="mb-1 font-semibold text-[#fafafa]">
                  Don&apos;t scratch or pick
                </h3>
                <p className="text-sm text-[#a1a1aa]">
                  Scabbing and itching are normal. Never scratch or peel — it pulls out ink
                  and can leave scars.
                </p>
              </div>
            </div>

            <h3 className="mt-8 mb-3 text-lg font-bold text-[#fafafa]">
              Avoid during this stage
            </h3>
            <ul className="flex flex-col gap-2">
              {AVOID.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#232329] p-4 text-sm text-[#a1a1aa]"
                >
                  <span className="mt-0.5 shrink-0 text-[#dc2626]">&times;</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Long-term care */}
          <section id="long-term" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              Long-term care (once healed)
            </h2>
            <p className="mb-6">
              Healing isn&apos;t the end. A few habits keep your tattoo looking sharp for
              years.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {LONG_TERM.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <Sun size={18} className="mb-3 text-[#d97706]" />
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{item.title}</h3>
                  <p className="text-sm text-[#a1a1aa]">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Warning signs */}
          <section id="warning" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              When to see a professional
            </h2>
            <p className="mb-6">
              Most tattoos heal on their own. But see a medical professional — don&apos;t
              self-treat — if you notice any of these:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WARNING.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#dc2626]/25 bg-[#dc2626]/10 p-4 text-sm text-[#d4d4d8]"
                >
                  <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#dc2626]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-[#a1a1aa]">
              This guide is general information and is not a substitute for diagnosis or
              treatment. If something seems wrong, consult a medical professional.
            </p>
          </section>

          {/* 5. Timeline */}
          <section id="timeline" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Healing timeline</h2>
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-[#232329] text-[#fafafa]">
                    <th className="px-4 py-3 font-semibold">Stage</th>
                    <th className="px-4 py-3 font-semibold">What&apos;s happening</th>
                    <th className="px-4 py-3 font-semibold">Key</th>
                  </tr>
                </thead>
                <tbody>
                  {TIMELINE.map((row) => (
                    <tr
                      key={row.when}
                      className="border-t border-white/10 align-top text-[#a1a1aa]"
                    >
                      <td className="px-4 py-3 font-medium text-[#fafafa]">
                        <CalendarClock
                          size={14}
                          className="mr-1.5 inline align-[-2px] text-[#f19a3e]"
                        />
                        {row.when}
                      </td>
                      <td className="px-4 py-3">{row.state}</td>
                      <td className="px-4 py-3">{row.key}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-[#71717a]">
              Healing speed varies by person, placement, and the work itself.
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
              Get it right the first time
            </h2>
            <p className="mb-6 mx-auto max-w-xl text-[#a1a1aa]">
              Care matters — but so does a decision you won&apos;t regret. Before you commit
              to a tattoo for life, drop it onto a photo of your own body with inkPEEK and
              lock in the placement, size, and style.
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
                href="/tattoo-styles"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Explore tattoo styles
                <ChevronRight size={14} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-[#f19a3e] hover:underline"
              >
                Why preview first
                <ChevronRight size={14} />
              </Link>
            </div>
          </section>
        </RevealGroup>
      </main>
    </div>
  );
}
