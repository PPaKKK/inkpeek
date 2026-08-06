import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowRight,
  Zap,
  Eye,
  Clock,
  Ruler,
  MapPin,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About — inkPEEK',
  description:
    'How inkPEEK works, why previewing a tattoo before you commit matters, and a guide to tattoo styles, placement, and photo tips for a regret-free decision.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About — inkPEEK',
    description:
      'How inkPEEK works, why previewing a tattoo before you commit matters, and photo tips for a regret-free decision.',
    url: '/about',
    type: 'website',
  },
};

// Hub anchor navigation (animalface style: content stays expanded, nav jumps to section)
// `nav` = short label for the top pill bar, `label` = full section heading
const SECTIONS = [
  { id: 'why', nav: 'Why preview', label: 'Why preview first' },
  { id: 'styles', nav: 'Styles', label: 'Tattoo styles' },
  { id: 'placement', nav: 'Placement', label: 'Placement guide' },
  { id: 'how', nav: 'How it works', label: 'How inkPEEK works' },
  { id: 'tips', nav: 'Photo tips', label: 'Photo tips' },
  { id: 'story', nav: 'Story', label: "Who's behind inkPEEK" },
  { id: 'try', nav: 'Try it', label: 'Try it free' },
];

// Shared box style for every hub section
const SECTION_BOX = 'scroll-mt-24 rounded-2xl border border-white/10 bg-[#202025] p-6';

// Placement — factors to weigh when choosing a spot
const PLACEMENT_FACTORS = [
  {
    icon: Zap,
    tint: '#fee2e2',
    fg: '#dc2626',
    title: 'Pain',
    body: 'Areas close to bone or with thin skin (ribs, ankles, hands) generally hurt more, while fleshier spots like the outer forearm or thigh tend to be easier.',
  },
  {
    icon: Eye,
    tint: '#e8f2ff',
    fg: '#2291ff',
    title: 'Visibility & setting',
    body: 'Hands, neck, and face are hard to cover day to day. Think about how visible you want it to be for work and everyday life.',
  },
  {
    icon: Clock,
    tint: '#fff8ef',
    fg: '#d97706',
    title: 'How it ages',
    body: 'High-friction areas like hands and feet can fade faster, and frequent sun exposure or major weight changes can affect a tattoo over time.',
  },
  {
    icon: Ruler,
    tint: '#f1ebfe',
    fg: '#7c3aed',
    title: 'Size & shape',
    body: 'The curve and surface area of a spot decide what size works. Long, flowing designs suit arms and calves; broad pieces fit the back and thigh.',
  },
];

// Placement — popular body areas (informational, not links)
const PLACEMENT_AREAS = [
  { name: 'Forearm', note: 'Visible with moderate pain — a popular first tattoo.' },
  { name: 'Upper arm', note: 'Roomy and easy to cover, fits a wide range of sizes.' },
  { name: 'Wrist', note: 'Best for small, delicate designs.' },
  { name: 'Back', note: 'Lots of space for large pieces.' },
  { name: 'Thigh', note: 'Broad and less painful, great for color work.' },
  { name: 'Ankle', note: 'Suits small designs, though it can be tender.' },
];

// How it works — the product flow (Upload Tattoo → Body Photo → Preview)
const HOW_STEPS = [
  {
    title: 'Upload your design',
    body: 'Add your tattoo design as a PNG or JPG. inkPEEK removes the background automatically, leaving just the linework.',
  },
  {
    title: 'Upload your body photo',
    body: 'Take a photo of the spot where you want the tattoo and upload it.',
  },
  {
    title: 'Depth analysis & blend',
    body: "AI estimates the contours and depth in your photo, lays the design onto your skin following its curve and angle, and blends it into your skin's natural light and shadow.",
  },
  {
    title: 'Preview & adjust',
    body: 'Check the result and fine-tune the position and size until it looks right.',
  },
];

// Photo tips — checklist for a better preview
const PHOTO_TIPS = [
  {
    title: 'Bright, even lighting',
    body: 'Natural light works best. Avoid harsh shadows and strong backlight.',
  },
  {
    title: 'Face the camera straight on',
    body: "Aim the camera straight at the area rather than from a sharp angle — a head-on shot gives inkPEEK the clearest read of your skin's shape.",
  },
  {
    title: 'Fill the frame',
    body: "Don't shoot from too far — let the spot where you want the tattoo fill the frame.",
  },
  {
    title: 'Keep it sharp',
    body: "Hold steady and focus so the shot isn't blurry.",
  },
  {
    title: 'Clean background',
    body: 'A simple background makes background removal and blending look more natural.',
  },
  {
    title: 'Show bare skin',
    body: "Don't cover the target area with clothing or accessories.",
  },
];

const WHY_POINTS = [
  {
    title: "What you imagine isn't what you get",
    body: "Size, angle, and placement are hard to judge until the design is actually on your body. Most regret — “I wish I'd gone smaller,” “the placement feels off” — comes from never seeing it first.",
  },
  {
    title: 'Undoing it is expensive',
    body: 'If you change your mind, your options are a cover-up or laser removal — both costly, painful, and spread across multiple sessions. Getting it right the first time is by far the cheapest path.',
  },
  {
    title: 'It helps you decide and communicate',
    body: 'A preview lets you settle on style, size, and placement with confidence, and makes it easier to show your artist exactly what you have in mind. It also gives an impulsive decision a moment to breathe.',
  },
];

export default function AboutPage() {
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
        {/* Hero */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[#fafafa]">
            About inkPEEK
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-2xl">
            A tattoo stays with you for life. Here&apos;s why it&apos;s worth
            previewing before you commit, a look at the main styles and
            placements, and how inkPEEK puts your design onto a photo of your own
            body — everything you need to decide with confidence.
          </p>
        </div>

        {/* Anchor navigation — single horizontal row, scrolls sideways on overflow */}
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

        {/* Sections (always expanded) */}
        <div className="flex flex-col gap-10 text-[#a1a1aa] leading-relaxed">
          {/* 1. Why preview first */}
          <section id="why" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Why preview first</h2>
            <p className="mb-6">
              A tattoo is permanent — once it&apos;s on, it&apos;s with you for life. Picturing a
              design in your head is one thing; seeing how it actually sits on your skin is another.
              A design on paper is flat, but your body is curved, lit, and shadowed — and the same
              design reads completely differently on a forearm than on a wrist.
            </p>
            <div className="flex flex-col gap-3">
              {WHY_POINTS.map((point, i) => (
                <div
                  key={point.title}
                  className="flex gap-4 rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f19a3e] text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 font-semibold text-[#fafafa]">{point.title}</h3>
                    <p className="text-sm text-[#a1a1aa]">{point.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6">
              inkPEEK is built for exactly that moment — right before you commit. Drop a design onto
              a photo of your own body and see how it looks before the needle ever touches skin.
            </p>
          </section>

          {/* 2. Tattoo styles — short pointer to the dedicated /tattoo-styles guide */}
          <section id="styles" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Tattoo styles</h2>
            <p className="mb-4">
              The style you choose changes everything about how a tattoo feels. The same motif can
              read completely differently as thin linework or as bold, solid black. We cover the
              main styles — fine-line, lettering, blackwork, traditional, neo-traditional, Japanese,
              geometric, Chicano, and new school — each with its look, common motifs, and best
              placements.
            </p>
            <p className="mb-6">
              Browse them all on our dedicated styles guide, then drop your favorite onto a photo of
              your own body with inkPEEK.
            </p>
            <Link
              href="/tattoo-styles"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f19a3e] px-6 py-3 text-sm font-bold text-[#053c5e] transition-colors hover:bg-[#e8882a]"
            >
              Explore all tattoo styles
              <ChevronRight size={16} />
            </Link>
          </section>

          {/* 3. Placement guide */}
          <section id="placement" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Placement guide</h2>
            <p className="mb-6">
              Where you place a tattoo affects how much it hurts, how visible it is, and how well it
              holds up over time. Placement matters just as much as the design itself. Think through
              the factors below, then drop your design onto a photo of that exact spot with inkPEEK
              to judge size and position far more accurately.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PLACEMENT_FACTORS.map((factor) => {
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

            <p className="mt-4 text-sm">
              Wondering how much each spot hurts? See our{' '}
              <Link href="/guides/tattoo-pain" className="text-[#f19a3e] hover:underline">
                tattoo pain guide
              </Link>{' '}
              for a full breakdown by body part.
            </p>

            <h3 className="mt-8 mb-3 text-lg font-bold text-[#fafafa]">Popular placements</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PLACEMENT_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="rounded-xl border border-white/10 bg-[#232329] p-4"
                >
                  <div className="mb-0.5 flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#16a34a]" />
                    <h4 className="font-semibold text-[#fafafa]">{area.name}</h4>
                  </div>
                  <p className="text-sm text-[#a1a1aa]">{area.note}</p>
                </div>
              ))}
            </div>

            <p className="mt-6">
              Once you&apos;ve picked a spot, photograph it and upload it to inkPEEK to see exactly
              how your design sits before you commit.
            </p>
          </section>

          {/* 4. How inkPEEK works */}
          <section id="how" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">How inkPEEK works</h2>
            <p className="mb-6">
              Paste an image on top and it looks like a sticker — flat, ignoring the fact that skin
              curves and catches light. inkPEEK isn&apos;t a simple overlay: it reads the depth in
              your photo, wraps the design onto your skin at the right curve and angle, and blends it
              into your skin&apos;s light and shadow. No account, no install — it runs right in your
              browser.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {HOW_STEPS.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#f19a3e] text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mb-1 font-semibold text-[#fafafa]">{step.title}</h3>
                  <p className="text-sm text-[#a1a1aa]">{step.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6">
              Under the hood, inkPEEK uses depth estimation, background removal, and luminance-based
              blending — so your design looks engraved into the skin, not pasted on top.
            </p>
            <p className="mt-3 text-sm text-[#a1a1aa]">
              Your photos are processed by our AI service and aren&apos;t stored by inkPEEK. See our{' '}
              <Link href="/privacy" className="text-[#f19a3e] hover:underline">
                Privacy Policy
              </Link>{' '}
              for details.
            </p>
          </section>

          {/* 5. Photo tips */}
          <section id="tips" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Photo tips</h2>
            <p className="mb-6">
              A good result starts with a good photo. Follow the tips below and inkPEEK can read your
              photo more accurately, giving you a far more natural preview.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PHOTO_TIPS.map((tip) => (
                <div
                  key={tip.title}
                  className="flex gap-3 rounded-xl border border-white/10 bg-[#232329] p-5"
                >
                  <Check size={18} className="mt-0.5 shrink-0 text-[#16a34a]" />
                  <div>
                    <h3 className="mb-1 font-semibold text-[#fafafa]">{tip.title}</h3>
                    <p className="text-sm text-[#a1a1aa]">{tip.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6">
              It doesn&apos;t have to be perfect — even a few of these will noticeably improve your
              result.
            </p>
          </section>

          {/* 6. Who's behind inkPEEK */}
          <section id="story" className={SECTION_BOX}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
              Who&apos;s behind inkPEEK
            </h2>
            <p className="mb-4">
              inkPEEK is built and run by one person. I wanted a tattoo myself —
              and the idea of committing to something permanent based on pure
              imagination scared me. When I went looking for a way to see a design
              on my own body first, everything I found was locked behind a paid
              subscription. That felt wrong for a decision this personal, so I
              built my own tool — and made it free.
            </p>
            <p className="mb-4">
              Getting it to look right took hundreds of test previews: teaching it
              to read the depth of a photo, and to blend ink into the skin&apos;s
              light instead of pasting it on top like a sticker. The guides on
              this site come out of that same process — they&apos;re written from
              what I learned building and using the tool, not collected from
              somewhere else.
            </p>
            <p>
              inkPEEK stays free, with no sign-up and no photos stored. Questions,
              feedback, or bug reports are always welcome:{' '}
              <a
                href="mailto:inkpeek@gmail.com"
                className="text-[#f19a3e] hover:underline"
              >
                inkpeek@gmail.com
              </a>{' '}
              or the{' '}
              <Link href="/contact" className="text-[#f19a3e] hover:underline">
                contact page
              </Link>
              .
            </p>
          </section>

          {/* 7. Try it free */}
          <section id="try" className={`${SECTION_BOX} text-center`}>
            <h2 className="text-2xl font-bold text-[#fafafa] mb-3">Try it free</h2>
            <p className="mb-6 text-[#a1a1aa]">
              Now it&apos;s your turn. Drop in a design and see it on your own body.
            </p>
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f19a3e] px-8 py-3.5 text-sm font-bold text-[#053c5e] transition-colors hover:bg-[#e8882a]"
            >
              Start your preview
              <ArrowRight size={18} />
            </Link>
            <p className="mt-4 text-sm text-[#a1a1aa]">Free · No sign-up · No photos saved</p>
          </section>
        </div>
      </main>
    </div>
  );
}
