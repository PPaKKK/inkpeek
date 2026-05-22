import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'About — inkPEEK',
  description:
    'inkPEEK is a free web tool that lets you preview a tattoo on your body before getting inked. Built by a solo developer who was once thinking about getting a tattoo.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header
        right={
          <Link
            href="/"
            className="flex items-center gap-1 text-sm text-[#888] hover:text-[#f5f5f5] transition-colors"
          >
            <ChevronLeft size={16} />
            Back
          </Link>
        }
      />

      {/* Main */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12">
        {/* Title */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-3">About inkPEEK</h1>
          <p className="text-sm text-[#666]">Try before you ink.</p>
        </div>

        <div className="flex flex-col gap-10 text-[#ccc] leading-relaxed">

          {/* Intro */}
          <section>
            <p>
              inkPEEK is a free web tool that lets you preview how a tattoo design would look on your
              body — before you ever sit in the chair.
            </p>
          </section>

          {/* The story */}
          <section>
            <h2 className="text-xl font-bold text-[#f5f5f5] mb-3">
              The story behind inkPEEK
            </h2>
            <div className="flex flex-col gap-3">
              <p>I built inkPEEK because I was thinking about getting a tattoo.</p>
              <p>
                I had a design I liked, and I knew where on my body I wanted it, but I couldn&apos;t
                actually <em className="text-[#f5f5f5] not-italic font-medium">see</em> it. I&apos;d
                stare at the reference image, then look at my arm, then back at the reference, and
                try to imagine the two combined. Stencils at the studio help a little, but by then
                you&apos;ve already booked the appointment.
              </p>
              <p>
                I tried the usual workarounds — overlaying images in Photoshop, asking artists to
                mock something up — and none of it really worked. The result always looked flat,
                pasted on, like a sticker. Skin has curves, depth, lighting. A tattoo on a forearm
                doesn&apos;t sit the same way it sits on a piece of paper.
              </p>
              <p>
                So I built the thing I wished existed: a tool that takes a photo of your body, takes
                a tattoo design, and shows you a preview that actually looks like it&apos;s{' '}
                <em className="text-[#f5f5f5] not-italic font-medium">on</em> you. Not pasted on
                top — sitting on the skin, following the contour, matching the angle.
              </p>
              <p>
                That&apos;s all inkPEEK does. It doesn&apos;t try to be a tattoo studio, a
                marketplace, or a social network. It&apos;s one tool, doing one job, for the moment
                right before you commit.
              </p>
            </div>
          </section>

          {/* How it works */}
          <section>
            <h2 className="text-xl font-bold text-[#f5f5f5] mb-3">How it works</h2>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-[#333]">
                <strong className="text-[#f5f5f5]">Upload a photo</strong> of the body part where
                you want the tattoo.
              </li>
              <li className="pl-4 border-l border-[#333]">
                <strong className="text-[#f5f5f5]">Upload the tattoo design</strong> as a PNG or
                JPG.
              </li>
              <li className="pl-4 border-l border-[#333]">
                <strong className="text-[#f5f5f5]">Preview the result</strong> — inkPEEK uses depth
                estimation and background removal to blend the design onto your skin naturally.
              </li>
            </ul>
            <p className="mt-3 text-[#888]">
              That&apos;s it. No account. No payment. No &quot;premium tier.&quot;
            </p>
          </section>

          {/* Your privacy */}
          <section>
            <h2 className="text-xl font-bold text-[#f5f5f5] mb-3">Your privacy</h2>
            <p className="mb-3">
              Your photos are processed{' '}
              <strong className="text-[#f5f5f5]">entirely in memory</strong> on our server and are{' '}
              <strong className="text-[#f5f5f5]">never stored</strong> in any database or file
              system. The preview result lives only in your browser&apos;s session storage and
              disappears the moment you close the tab.
            </p>
            <p className="mb-3">
              <strong className="text-[#f5f5f5]">
                We do not use your uploads to train AI models.
              </strong>{' '}
              Ever.
            </p>
            <p className="text-[#888]">
              For full details, see our{' '}
              <Link href="/privacy" className="text-[#2291ff] hover:underline">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/terms" className="text-[#2291ff] hover:underline">
                Terms of Service
              </Link>
              .
            </p>
          </section>

          {/* About the maker */}
          <section>
            <h2 className="text-xl font-bold text-[#f5f5f5] mb-3">About the maker</h2>
            <p className="mb-3">
              inkPEEK is built and operated by a solo developer who goes by{' '}
              <strong className="text-[#f5f5f5]">inkPEEK</strong>, based in the Republic of Korea.
              The service is offered free of charge; operating costs are covered by ads served
              through Google AdSense.
            </p>
            <p className="mb-4">
              If you have feedback, a bug to report, or a deletion request, please reach out:
            </p>
            <div className="p-4 bg-[#111] rounded-xl border border-[#222]">
              <p className="text-[#f5f5f5] font-semibold">inkPEEK</p>
              <p className="text-sm text-[#888] mt-1">Contact</p>
              <a
                href="mailto:qkrxogus53@gmail.com"
                className="text-[#2291ff] hover:underline mt-2 block"
              >
                qkrxogus53@gmail.com
              </a>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
