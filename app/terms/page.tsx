import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { ChevronLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service — inkPEEK',
  description: 'Terms of Service for inkPEEK. Learn the rules and guidelines for using our service.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms of Service — inkPEEK',
    description: 'Terms of Service for inkPEEK. Learn the rules and guidelines for using our service.',
    url: '/terms',
    type: 'website',
  },
};

export default function TermsOfServicePage() {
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
          <h1 className="text-3xl font-bold mb-3 text-[#fafafa]">Terms of Service</h1>
          <p className="text-sm text-[#a1a1aa]">
            Effective date: May 20, 2026 &nbsp;·&nbsp; Last updated: May 20, 2026
          </p>
        </div>

        <div className="flex flex-col gap-10 text-[#a1a1aa] leading-relaxed rounded-2xl border border-white/10 bg-[#202025] p-6 sm:p-10">

          {/* 1. Acceptance of Terms */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using inkPEEK (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), you
              agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to
              these Terms, please do not use the service.
            </p>
          </section>

          {/* 2. Age Requirement */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">2. Age Requirement</h2>
            <p>
              You must be at least 13 years old to use inkPEEK (or the equivalent minimum age in your
              jurisdiction — 14 in the Republic of Korea, 16 in some parts of the European Economic
              Area). By using inkPEEK, you represent that you meet this requirement. If you are under
              the applicable age, please do not use the service.
            </p>
          </section>

          {/* 3. Description of Service */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">3. Description of Service</h2>
            <p className="mb-3">
              inkPEEK is a free web-based tattoo preview simulation tool that lets you visualize how a
              tattoo design might look on your body before getting inked.
            </p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                Results are <strong className="text-[#fafafa]">visual simulations only</strong> and
                may differ from an actual tattoo due to factors such as skin tone, body contour, and
                artistic execution.
              </li>
              <li className="pl-4 border-l border-white/10">
                inkPEEK does not provide professional tattooing, medical, or cosmetic advice. Consult a
                qualified tattoo artist or healthcare professional before proceeding with any tattoo
                procedure.
              </li>
            </ul>
          </section>

          {/* 4. Use License */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">4. Use License</h2>
            <p className="mb-3">
              We grant you a limited, non-exclusive, non-transferable license to use inkPEEK for both
              personal and commercial purposes (for example, a tattoo artist using the tool with
              clients).
            </p>
            <p className="mb-2 text-[#fafafa] font-medium">You may not:</p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                Copy, reproduce, resell, or redistribute inkPEEK&apos;s logo, brand, user interface,
                or underlying code without prior written permission.
              </li>
              <li className="pl-4 border-l border-white/10">
                Use inkPEEK in any way that violates applicable laws or these Terms.
              </li>
            </ul>
          </section>

          {/* 5. Prohibited Content */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">5. Prohibited Content</h2>
            <p className="mb-3">
              You may not upload the following types of content to inkPEEK:
            </p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                Tattoo designs or images in which you do not hold the copyright or have no right to
                use (e.g., another artist&apos;s proprietary design uploaded without permission).
              </li>
              <li className="pl-4 border-l border-white/10">
                Sexually explicit or pornographic content.{' '}
                <span className="text-[#a1a1aa] text-sm">
                  Non-sexual partial nudity for the purpose of tattoo placement is permitted.
                </span>
              </li>
              <li className="pl-4 border-l border-white/10">
                Hateful, violent, or discriminatory imagery.
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">
                  Any content depicting minors in a sexual, exploitative, or otherwise harmful
                  context
                </strong>
                , including nude or partially nude images of minors. Such uploads will be{' '}
                <strong className="text-[#fafafa]">immediately blocked and reported</strong> to the
                appropriate authorities, including the{' '}
                <strong className="text-[#fafafa]">
                  Korea Communications Standards Commission (KCSC, 방송통신심의위원회)
                </strong>{' '}
                and, where applicable, the{' '}
                <strong className="text-[#fafafa]">
                  National Center for Missing &amp; Exploited Children (NCMEC)
                </strong>
                .
              </li>
            </ul>
            <p className="mt-3">
              <strong className="text-[#fafafa]">Enforcement.</strong> Because inkPEEK does not
              maintain user accounts, we enforce violations by blocking access from the offending
              IP address or device, and by reporting the matter to law enforcement when required by
              law.
            </p>
          </section>

          {/* 6. Intellectual Property & No AI Training */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              6. Intellectual Property &amp; No AI Training
            </h2>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Your images:</strong> Copyright in images you
                upload remains with you. You grant inkPEEK a limited, temporary license solely to
                process your images and return the result to you. We do not retain, view, or share
                your images after processing completes.
              </li>
              <li className="pl-4 border-l border-[#f19a3e]">
                <strong className="text-[#fafafa]">No AI training.</strong> inkPEEK does{' '}
                <strong className="text-[#fafafa]">not</strong> use your uploaded content to train,
                fine-tune, evaluate, or otherwise develop any AI or machine learning model. Your
                uploads are never used to improve our underlying models or any third party&apos;s
                models.
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">inkPEEK&apos;s property:</strong> The inkPEEK
                brand, logo, user interface design, and underlying code are owned by the operator and
                protected by applicable intellectual property laws.
              </li>
            </ul>
          </section>

          {/* 7. Disclaimers */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">7. Disclaimers</h2>
            <p className="mb-3">
              inkPEEK is provided on an{' '}
              <strong className="text-[#fafafa]">&quot;as-is&quot;</strong> and{' '}
              <strong className="text-[#fafafa]">&quot;as-available&quot;</strong> basis, without
              warranties of any kind, express or implied.
            </p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                We do not warrant the accuracy, completeness, or fitness for any particular purpose of
                the simulation results.
              </li>
              <li className="pl-4 border-l border-white/10">
                We do not guarantee uninterrupted or error-free operation of the service.
              </li>
              <li className="pl-4 border-l border-white/10">
                We are not liable for any service interruptions, outages, or loss of processing
                results.
              </li>
            </ul>
            <p className="mt-4 text-[#fafafa] font-medium">Tattoo simulation disclaimer.</p>
            <p className="mt-2">
              Simulation results produced by inkPEEK are{' '}
              <strong className="text-[#fafafa]">visual approximations only</strong>. Actual tattoo
              outcomes depend on many factors outside our control, including skin type, body
              movement, the artist&apos;s technique, ink type and quality, lighting conditions, and
              the healing process.{' '}
              <strong className="text-[#fafafa]">
                inkPEEK is not liable for any dissatisfaction, financial loss, or physical harm
                arising from real tattoo work based on a simulated preview produced by our service.
              </strong>
            </p>
          </section>

          {/* 8. Limitation of Liability */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">8. Limitation of Liability</h2>
            <p className="mb-3">
              To the maximum extent permitted by applicable law, inkPEEK and its operator shall not be
              liable for any indirect, incidental, special, consequential, or punitive damages,
              including but not limited to lost profits or data, arising out of or in connection with
              your use of the service.
            </p>
            <p className="mb-3">
              <strong className="text-[#fafafa]">
                To the maximum extent permitted by applicable law
              </strong>
              , inkPEEK&apos;s total cumulative liability arising out of or in connection with the
              service shall not exceed the greater of (a) the amount you have paid to use the
              service (which is zero, since the service is free) or (b){' '}
              <strong className="text-[#fafafa]">USD 100</strong>.
            </p>
            <p>
              <strong className="text-[#fafafa]">Korean law exception.</strong> Under the laws of
              the Republic of Korea, liability for{' '}
              <strong className="text-[#fafafa]">
                intentional misconduct or gross negligence
              </strong>{' '}
              cannot be excluded or limited, and nothing in these Terms shall exclude such
              liability.
            </p>
          </section>

          {/* 9. Indemnification */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">9. Indemnification</h2>
            <p>
              <strong className="text-[#fafafa]">
                To the extent permitted by applicable law
              </strong>
              , you agree to indemnify, defend, and hold harmless inkPEEK and its operator from and
              against any claims, damages, losses, or expenses (including reasonable legal fees)
              arising out of or related to your violation of these Terms or your misuse of the
              service.
            </p>
          </section>

          {/* 10. Third-Party Advertisements */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              10. Third-Party Advertisements
            </h2>
            <p className="mb-3">
              inkPEEK displays third-party advertisements served by{' '}
              <strong className="text-[#fafafa]">Google AdSense</strong>. inkPEEK does not endorse
              and is not responsible for:
            </p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                The content, accuracy, or legality of any third-party advertisement.
              </li>
              <li className="pl-4 border-l border-white/10">
                Any transaction, dispute, or loss arising from your interaction with advertisers or
                advertised products.
              </li>
            </ul>
            <p className="mt-3">
              Data processing related to advertising (including cookies and personalization) is
              described in our{' '}
              <Link href="/privacy" className="text-[#f19a3e] hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          {/* 11. Termination */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">11. Termination</h2>
            <p>
              We reserve the right to suspend or terminate your access to inkPEEK at any time, with or
              without notice, if we reasonably believe you have violated these Terms or applicable law.
              Sections 6, 7, 8, 9, 14, and 15 of these Terms survive any termination.
            </p>
          </section>

          {/* 12. Changes to Service */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">12. Changes to Service</h2>
            <p>
              We reserve the right to modify, suspend, or discontinue inkPEEK at any time. We will
              make reasonable efforts to provide advance notice of significant changes, but we are not
              obligated to do so. We are not liable to you or any third party for any modification,
              suspension, or discontinuation of the service.
            </p>
          </section>

          {/* 13. Changes to Terms */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">13. Changes to Terms</h2>
            <p>
              We may update these Terms from time to time. When we do, we will revise the &quot;Last
              updated&quot; date at the top of this page. Continued use of inkPEEK after changes are
              posted constitutes your acceptance of the revised Terms.
            </p>
          </section>

          {/* 14. Severability */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">14. Severability</h2>
            <p>
              If any provision of these Terms is found to be unenforceable or invalid under applicable
              law, that provision will be limited or eliminated to the minimum extent necessary, and
              the remaining provisions will continue in full force and effect.
            </p>
          </section>

          {/* 15. Governing Law & Contact */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">15. Governing Law &amp; Contact</h2>
            <ul className="flex flex-col gap-3 list-none mb-4">
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Governing law.</strong> These Terms are governed
                by and construed in accordance with the laws of the{' '}
                <strong className="text-[#fafafa]">Republic of Korea</strong>, without regard to its
                conflict-of-laws principles.
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Jurisdiction.</strong> Any dispute arising out of
                or related to these Terms or the service shall be brought exclusively in the{' '}
                <strong className="text-[#fafafa]">
                  Seoul Central District Court (서울중앙지방법원)
                </strong>
                , except where the{' '}
                <strong className="text-[#fafafa]">
                  Framework Act on Consumers (소비자기본법)
                </strong>{' '}
                of the Republic of Korea grants a consumer the right to bring an action in the
                court of the consumer&apos;s place of residence.
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Amicable resolution.</strong> Before filing any
                formal claim, we encourage you to contact us by email so we can attempt to resolve
                the dispute informally.
              </li>
            </ul>
            <div className="p-4 bg-[#232329] rounded-xl border border-white/10">
              <p className="text-[#fafafa] font-semibold">inkPEEK</p>
              <p className="text-sm text-[#a1a1aa] mt-1">Service Operator</p>
              <a
                href="mailto:inkpeek@gmail.com"
                className="text-[#f19a3e] hover:underline mt-2 block"
              >
                inkpeek@gmail.com
              </a>
              <p className="text-sm text-[#a1a1aa] mt-1">Governing law: Republic of Korea</p>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
