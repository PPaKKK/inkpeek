'use client';

import Link from 'next/link';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

// `aText` mirrors the JSX answer as plain text for the FAQPage JSON-LD below.
const FAQS: { q: string; a: React.ReactNode; aText: string }[] = [
  {
    q: 'Is inkPEEK free?',
    aText:
      "Yes. inkPEEK is completely free to use — there's no payment, subscription, or trial. Upload your design and a photo, preview as many times as you like, and download the result at no cost.",
    a: (
      <p>
        Yes. inkPEEK is completely free to use — there&apos;s no payment,
        subscription, or trial. Upload your design and a photo, preview as many
        times as you like, and download the result at no cost.
      </p>
    ),
  },
  {
    q: 'Do I need an account or sign-up?',
    aText:
      "No. inkPEEK works without any account, login, or email. Just open the site and start — there's nothing to register and no password to remember.",
    a: (
      <p>
        No. inkPEEK works without any account, login, or email. Just open the
        site and start — there&apos;s nothing to register and no password to
        remember.
      </p>
    ),
  },
  {
    q: 'Are my photos stored anywhere?',
    aText:
      "No. Your uploaded images are processed in memory and are never written to any database or permanent storage. They exist on our server only for the few seconds it takes to process a single request, and the result is sent straight back to your browser. The preview is kept only in your browser's session storage and is cleared when you close the tab. No one at inkPEEK reviews your uploads. See our Privacy Policy for full details.",
    a: (
      <p>
        No. Your uploaded images are processed in memory and are never written
        to any database or permanent storage. They exist on our server only for
        the few seconds it takes to process a single request, and the result is
        sent straight back to your browser. The preview is kept only in your
        browser&apos;s session storage and is cleared when you close the tab. No
        one at inkPEEK reviews your uploads. See our{' '}
        <Link href="/privacy">Privacy Policy</Link> for full details.
      </p>
    ),
  },
  {
    q: 'What image formats can I upload?',
    aText:
      "You can upload PNG, JPG, or WEBP files for both your tattoo design and your body photo. For tattoo designs, the background is removed automatically, so you don't need a transparent file to start.",
    a: (
      <p>
        You can upload PNG, JPG, or WEBP files for both your tattoo design and
        your body photo. For tattoo designs, the background is removed
        automatically, so you don&apos;t need a transparent file to start.
      </p>
    ),
  },
  {
    q: 'Where on my body can I preview a tattoo?',
    aText:
      "Just about anywhere — forearm, upper arm, thigh, calf, back, chest, and more. Because inkPEEK reads the depth of your photo and wraps the design to your skin, curved areas work just as well as flat ones — that's the whole point. For the most accurate result, the main thing isn't the body part but the photo itself: clear focus, even lighting, and the area you want to tattoo filling most of the frame.",
    a: (
      <p>
        Just about anywhere — forearm, upper arm, thigh, calf, back, chest, and
        more. Because inkPEEK reads the depth of your photo and wraps the design
        to your skin, curved areas work just as well as flat ones — that&apos;s
        the whole point. For the most accurate result, the main thing isn&apos;t
        the body part but the photo itself: clear focus, even lighting, and the
        area you want to tattoo filling most of the frame. See our{' '}
        <Link href="/about#tips">photo tips</Link> for a quick checklist.
      </p>
    ),
  },
  {
    q: 'How does it look so realistic?',
    aText:
      "Instead of pasting your design flat on top like a sticker, inkPEEK reads the depth and contours of your photo and wraps the design to match the curve and angle of your skin. Combined with automatic background removal and a realism mode that blends the design into your skin's natural light and shadow, this makes the design look inked into the skin rather than stuck on it.",
    a: (
      <p>
        Instead of pasting your design flat on top like a sticker, inkPEEK reads
        the depth and contours of your photo and wraps the design to match the
        curve and angle of your skin. Combined with automatic background removal
        and a realism mode that blends the design into your skin&apos;s natural
        light and shadow, this makes the design look inked into the skin rather
        than stuck on it.
      </p>
    ),
  },
  {
    q: 'Can I use it on my phone?',
    aText:
      "Yes. inkPEEK runs in your web browser and is designed to work on both desktop and mobile — there's nothing to install. On a phone you can take a photo and preview right away.",
    a: (
      <p>
        Yes. inkPEEK runs in your web browser and is designed to work on both
        desktop and mobile — there&apos;s nothing to install. On a phone you can
        take a photo and preview right away.
      </p>
    ),
  },
  {
    q: 'How can I contact you?',
    aText:
      'Email us at inkpeek@gmail.com — for questions, feedback, bug reports, or privacy requests. You can also find more on our Contact page. We usually reply within 2–3 business days.',
    a: (
      <p>
        Email us at{' '}
        <a href="mailto:inkpeek@gmail.com">inkpeek@gmail.com</a> — for questions,
        feedback, bug reports, or privacy requests. You can also find more on our{' '}
        <Link href="/contact">Contact page</Link>. We usually reply within 2–3
        business days.
      </p>
    ),
  },
];

const FAQ_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, aText }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: aText },
  })),
};

export function Faq() {
  return (
    <section id="faq" className="px-6 py-28">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col items-center gap-4 text-center mb-14">
          <h2 className="text-4xl sm:text-5xl text-[#fafafa]">FAQ</h2>
          <p className="text-base sm:text-lg text-[#a1a1aa] leading-relaxed">
            Quick answers before you try it.
          </p>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
        />

        {/* hiddenUntilFound keeps closed answers in the DOM (SSR + find-in-page
            + crawlable) instead of unmounting them. */}
        <Accordion
          multiple={false}
          hiddenUntilFound
          className="rounded-2xl border border-white/10 bg-[#202025] p-2"
        >
          {FAQS.map(({ q, a }, i) => (
            <AccordionItem
              key={i}
              className="rounded-xl border-white/10 px-5 data-open:bg-[#2b2b32] data-open:shadow-sm data-open:border-transparent"
            >
              <AccordionTrigger className="py-4 text-base font-bold text-[#fafafa] hover:no-underline">
                {q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-[#a1a1aa] leading-relaxed [&_a]:!text-[#f19a3e] [&_a]:hover:!text-[#f8b86e]">
                {a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
