import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { ChevronLeft, Mail, Bug, Shield, Lightbulb, Handshake } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact — inkPEEK',
  description:
    'Get in touch with the inkPEEK team. Questions, feedback, bug reports, privacy requests, or partnership inquiries — we read every message.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact — inkPEEK',
    description:
      'Get in touch with the inkPEEK team. Questions, feedback, bug reports, privacy requests, or partnership inquiries.',
    url: '/contact',
    type: 'website',
  },
};

const REASONS = [
  {
    icon: Lightbulb,
    title: 'Feedback & ideas',
    desc: 'Tell us what works, what does not, and what you wish inkPEEK could do. Feature requests genuinely shape what we build next.',
  },
  {
    icon: Bug,
    title: 'Bug reports',
    desc: 'Spotted something broken — an upload that fails, a preview that looks off, a layout glitch? Let us know your device and browser so we can reproduce it.',
  },
  {
    icon: Shield,
    title: 'Privacy & data requests',
    desc: 'Questions about how your photos are handled, or a request related to your data. See our Privacy Policy first — most answers are there.',
  },
  {
    icon: Handshake,
    title: 'Partnerships & press',
    desc: 'Tattoo artists, studios, and media: reach out if you would like to collaborate, integrate, or write about inkPEEK.',
  },
];

export default function ContactPage() {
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

      {/* Main */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12">
        {/* Title */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-3 text-[#fafafa]">Contact</h1>
          <p className="text-sm text-[#a1a1aa]">
            We&apos;re a small team and we read every message.
          </p>
        </div>

        <div className="flex flex-col gap-10 text-[#a1a1aa] leading-relaxed">
          {/* Intro + email */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">Get in touch</h2>
            <p className="mb-4">
              inkPEEK is a free tool for previewing how a tattoo would look on
              your body before you commit. Whether you have a question, found a
              bug, want to suggest a feature, or have a privacy request, the best
              way to reach us is by email. There is no account or login required
              to contact us — just send a message and we&apos;ll get back to you.
            </p>
            <div className="flex items-center gap-3 p-4 bg-[#232329] rounded-xl border border-white/10">
              <Mail size={20} className="text-[#f19a3e] shrink-0" />
              <a
                href="mailto:inkpeek@gmail.com"
                className="text-[#f19a3e] hover:underline font-semibold break-all"
              >
                inkpeek@gmail.com
              </a>
            </div>
          </section>

          {/* What to contact about */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              What you can reach us about
            </h2>
            <p className="mb-4">
              To help us respond faster, it helps to include a clear subject and
              any relevant details. Here are the things people most often write
              to us about:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {REASONS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex flex-col gap-2 p-4 rounded-xl border border-white/10 bg-[#232329]"
                >
                  <div className="flex items-center gap-2">
                    <Icon size={18} className="text-[#f19a3e] shrink-0" />
                    <p className="font-bold text-[#fafafa]">{title}</p>
                  </div>
                  <p className="text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Response time */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              Response time
            </h2>
            <p>
              We typically reply within 2–3 business days. inkPEEK is operated by
              a small independent team in the Republic of Korea, so responses may
              take a little longer over weekends and holidays. If your message is
              about a privacy or data request, please mention that in the subject
              line so we can prioritize it.
            </p>
          </section>

          {/* Before you write */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              Before you write
            </h2>
            <p className="mb-3">
              A few quick links that may already answer your question:
            </p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                <Link href="/about" className="text-[#f19a3e] hover:underline">
                  About inkPEEK
                </Link>{' '}
                — what the tool does, tattoo styles, placement, and photo tips.
              </li>
              <li className="pl-4 border-l border-white/10">
                <Link href="/privacy" className="text-[#f19a3e] hover:underline">
                  Privacy Policy
                </Link>{' '}
                — how your uploaded photos are handled (processed by our AI service, not stored
                by inkPEEK).
              </li>
              <li className="pl-4 border-l border-white/10">
                <Link href="/terms" className="text-[#f19a3e] hover:underline">
                  Terms of Service
                </Link>{' '}
                — the rules for using inkPEEK.
              </li>
            </ul>
          </section>

          {/* Operator */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              Who runs inkPEEK
            </h2>
            <div className="p-4 bg-[#232329] rounded-xl border border-white/10">
              <p className="text-[#fafafa] font-semibold">inkPEEK</p>
              <p className="text-sm text-[#a1a1aa] mt-1">
                Independent tattoo-preview tool
              </p>
              <a
                href="mailto:inkpeek@gmail.com"
                className="text-[#f19a3e] hover:underline mt-2 block"
              >
                inkpeek@gmail.com
              </a>
              <p className="text-sm text-[#a1a1aa] mt-1">
                Operated from the Republic of Korea
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
