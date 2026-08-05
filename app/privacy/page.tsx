import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { ChevronLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy — inkPEEK',
  description: 'Privacy Policy for inkPEEK. Learn how we handle your data.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policy — inkPEEK',
    description: 'Privacy Policy for inkPEEK. Learn how we handle your data.',
    url: '/privacy',
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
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
          <h1 className="text-3xl font-bold mb-3 text-[#fafafa]">Privacy Policy</h1>
          <p className="text-sm text-[#a1a1aa]">
            Effective date: May 20, 2026 &nbsp;·&nbsp; Last updated: May 20, 2026
          </p>
        </div>

        <div className="flex flex-col gap-10 text-[#a1a1aa] leading-relaxed rounded-2xl border border-white/10 bg-[#202025] p-6 sm:p-10">

          {/* 1. Introduction */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">1. Introduction</h2>
            <p>
              Welcome to inkPEEK (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). inkPEEK is a free web-based tool
              that lets you preview how a tattoo design would look on your body before getting inked.
              This Privacy Policy explains what information we collect, how we use it, and what choices
              you have. By using inkPEEK, you agree to the practices described in this policy.
            </p>
            <p className="mt-3">
              inkPEEK is operated from the Republic of Korea. The data controller responsible for the
              processing described here is <strong className="text-[#fafafa]">inkPEEK</strong> (contact:{' '}
              <a href="mailto:inkpeek@gmail.com" className="text-[#f19a3e] hover:underline">
                inkpeek@gmail.com
              </a>
              ).
            </p>
          </section>

          {/* 2. Information We Collect */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">2. Information We Collect</h2>
            <p className="mb-3">We collect the following limited information:</p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Images you upload.</strong> Tattoo design images
                and body photos you upload to use the service. Body photos may incidentally contain
                identifying features (such as your face or distinctive markings). We treat all uploaded
                images as sensitive and handle them as described in Section 3.
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Automatically collected technical data.</strong>{' '}
                IP address, browser type, device type, operating system, approximate region, and pages
                visited — collected via Vercel Analytics and Vercel Speed Insights for performance and
                usage statistics. Some of this data (such as IP address) may be considered personal
                data under laws like the GDPR.
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Cookies and similar technologies.</strong> Set by
                Google AdSense and our analytics providers for ad delivery and aggregated usage
                measurement. See Section 5.
              </li>
            </ul>
            <p className="mt-3">
              We do not require account creation and we do not ask you to provide identifiers such as
              your name, email address, phone number, or postal address.
            </p>
          </section>

          {/* 3. How We Handle Your Images */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">3. How We Handle Your Images</h2>
            <p className="mb-3 text-[#fafafa] font-medium">
              This is the most important section. Please read carefully:
            </p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-[#f19a3e]">
                To remove a tattoo design&apos;s background and to read the depth of a body photo,
                your image is sent over an encrypted HTTPS connection to our serverless functions,
                which forward it to{' '}
                <strong className="text-[#fafafa]">Replicate</strong>, a third-party AI processing
                provider, to be processed.
              </li>
              <li className="pl-4 border-l border-[#f19a3e]">
                The skin-shape analysis of your body photo runs{' '}
                <strong className="text-[#fafafa]">entirely in your browser</strong> and is never
                uploaded anywhere.
              </li>
              <li className="pl-4 border-l border-[#f19a3e]">
                <strong className="text-[#fafafa]">inkPEEK does not store your images.</strong> Our
                serverless functions hold them only in memory for the duration of a single request —
                we never write them to any database or persistent storage we control.
              </li>
              <li className="pl-4 border-l border-[#f19a3e]">
                On Replicate, the prediction&apos;s input and output are{' '}
                <strong className="text-[#fafafa]">automatically deleted after about one hour</strong>{' '}
                (per Replicate&apos;s data-retention policy).
              </li>
              <li className="pl-4 border-l border-[#f19a3e]">
                The result (a background-removed PNG or depth map) is returned to your browser and
                kept only in your{' '}
                <strong className="text-[#fafafa]">browser session</strong>, then{' '}
                <strong className="text-[#fafafa]">
                  automatically cleared when you close the tab
                </strong>
                .
              </li>
              <li className="pl-4 border-l border-[#f19a3e]">
                <strong className="text-[#fafafa]">
                  No human at inkPEEK reviews your uploads.
                </strong>{' '}
                We share your images only with Replicate, and only to perform the processing you
                requested — we do not sell them or use them for any other purpose.
              </li>
            </ul>
          </section>

          {/* 4. Third-Party Services */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">4. Third-Party Services</h2>
            <p className="mb-3">
              We use the following third-party services. Each has its own privacy policy:
            </p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Google AdSense</strong> — Displays advertisements.
                Uses cookies, including the DART cookie.{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f19a3e] hover:underline"
                >
                  Google Privacy Policy
                </a>
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Vercel</strong> — Hosts our website and the
                serverless functions that pass your image to the processing provider. Also provides
                aggregated, privacy-friendly Analytics &amp; Speed Insights. Images are handled in
                memory only and are not stored by us.{' '}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f19a3e] hover:underline"
                >
                  Vercel Privacy Policy
                </a>
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Replicate</strong> — AI processing for background
                removal and depth estimation. Your uploaded tattoo designs and body photos are sent
                to Replicate to be processed; per Replicate&apos;s policy, prediction inputs and
                outputs are automatically deleted about one hour after processing.{' '}
                <a
                  href="https://replicate.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f19a3e] hover:underline"
                >
                  Replicate Privacy Policy
                </a>
              </li>
            </ul>
          </section>

          {/* 5. Cookies and Advertising */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">5. Cookies and Advertising</h2>
            <p className="mb-3">
              inkPEEK uses cookies and similar technologies primarily through Google AdSense:
            </p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                Google, as a third-party vendor, uses cookies to serve ads on our site.
              </li>
              <li className="pl-4 border-l border-white/10">
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to
                you based on your visit to inkPEEK and other sites on the Internet.
              </li>
              <li className="pl-4 border-l border-white/10">
                For visitors in the European Economic Area (EEA), the United Kingdom, and Switzerland,
                we use a Google-certified Consent Management Platform (CMP) to obtain your consent
                before non-essential cookies (including advertising cookies) are set. You can change
                your choices at any time via the consent banner.
              </li>
              <li className="pl-4 border-l border-white/10">
                You may opt out of personalized advertising at any time by visiting{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f19a3e] hover:underline"
                >
                  Google Ads Settings
                </a>{' '}
                or{' '}
                <a
                  href="https://www.aboutads.info/choices"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f19a3e] hover:underline"
                >
                  www.aboutads.info
                </a>
                .
              </li>
              <li className="pl-4 border-l border-white/10">
                You can also disable cookies in your browser settings; doing so may affect site
                functionality.
              </li>
            </ul>
          </section>

          {/* 6. Data Sharing */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">6. Data Sharing</h2>
            <p className="mb-3">
              We do not sell, trade, or rent your personal information to third parties. The only
              times your data is processed outside our direct control are:
            </p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                When handled by our infrastructure and service providers (Vercel, Replicate, Google)
                strictly to operate the service — for example, sending your image to Replicate to
                process it.
              </li>
              <li className="pl-4 border-l border-white/10">
                When required to comply with applicable laws, regulations, or valid legal requests.
              </li>
            </ul>
          </section>

          {/* 7. Data Retention */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">7. Data Retention</h2>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Uploaded images:</strong> Not stored by inkPEEK —
                held in memory only for the duration of the request. They are sent to Replicate for
                processing, where the prediction input and output are automatically deleted about an
                hour later.
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Processed results:</strong> Stored only in your
                browser&apos;s session storage, cleared when you close the tab.
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Analytics data:</strong> Retained according to
                the policies of Vercel Analytics and Vercel Speed Insights.
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Cookies:</strong> Retained according to the
                policies of the respective providers and your own browser settings.
              </li>
            </ul>
          </section>

          {/* 8. Your Rights */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">8. Your Rights</h2>
            <p className="mb-3">You generally have the right to:</p>
            <ul className="flex flex-col gap-2 list-none">
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Opt out</strong> of personalized advertising at{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f19a3e] hover:underline"
                >
                  Google Ads Settings
                </a>
                .
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Disable cookies</strong> through your browser
                settings or our cookie consent banner (where shown).
              </li>
              <li className="pl-4 border-l border-white/10">
                <strong className="text-[#fafafa]">Request information</strong> about how your data
                is processed by contacting us at{' '}
                <a href="mailto:inkpeek@gmail.com" className="text-[#f19a3e] hover:underline">
                  inkpeek@gmail.com
                </a>
                .
              </li>
            </ul>
            <p className="mt-3">
              Because we do not store your uploaded images and do not maintain user accounts, in most
              cases there is no personal data on our side to access, correct, or delete.
            </p>
          </section>

          {/* 9. GDPR */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              9. Rights of Users in the European Economic Area, the United Kingdom, and Switzerland
              (GDPR / UK GDPR)
            </h2>
            <p className="mb-3">
              If you are located in the EEA, the UK, or Switzerland, you have the following rights
              under the General Data Protection Regulation and equivalent laws:
            </p>
            <ul className="flex flex-col gap-2 list-none">
              {[
                ['Access', 'the personal data we hold about you.'],
                ['Rectify', 'inaccurate personal data.'],
                ['Erasure', '("right to be forgotten").'],
                [
                  'Restrict or object to',
                  'processing, including objecting to processing based on legitimate interests.',
                ],
                ['Data portability', '.'],
                [
                  'Withdraw consent',
                  'at any time, where processing is based on consent (for example, advertising cookies).',
                ],
                ['Lodge a complaint', 'with your local data protection authority.'],
              ].map(([right, desc]) => (
                <li key={right} className="pl-4 border-l border-white/10">
                  The right to <strong className="text-[#fafafa]">{right}</strong> {desc}
                </li>
              ))}
            </ul>
            <p className="mt-3">
              Our legal bases for processing are: (i) your <strong className="text-[#fafafa]">consent</strong> for
              advertising cookies and similar technologies; (ii) our{' '}
              <strong className="text-[#fafafa]">legitimate interests</strong> in operating, securing,
              and improving the service (aggregated analytics, fraud prevention); and (iii){' '}
              <strong className="text-[#fafafa]">performance of a service</strong> you actively request
              (image processing).
            </p>
            <p className="mt-3">
              To exercise any of these rights, contact us at{' '}
              <a href="mailto:inkpeek@gmail.com" className="text-[#f19a3e] hover:underline">
                inkpeek@gmail.com
              </a>
              .
            </p>
          </section>

          {/* 10. CCPA */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              10. Rights of California Residents (CCPA / CPRA)
            </h2>
            <p className="mb-3">
              If you are a California resident, the California Consumer Privacy Act, as amended by
              the CPRA, gives you the right to:
            </p>
            <ul className="flex flex-col gap-2 list-none">
              {[
                ['Know', 'what categories of personal information we collect and how we use them.'],
                ['Access', 'the personal information we hold about you.'],
                ['Delete', 'personal information we hold about you, subject to certain exceptions.'],
                [
                  'Opt out',
                  'of the "sale" or "sharing" of personal information for cross-context behavioral advertising.',
                ],
                ['Non-discrimination', 'for exercising your privacy rights.'],
              ].map(([right, desc]) => (
                <li key={right} className="pl-4 border-l border-white/10">
                  <strong className="text-[#fafafa]">{right}</strong> — {desc}
                </li>
              ))}
            </ul>
            <p className="mt-3">
              <strong className="text-[#fafafa]">We do not sell personal information for money.</strong>{' '}
              However, the use of advertising cookies by Google AdSense may be considered
              &quot;sharing&quot; for cross-context behavioral advertising under the CPRA. You can opt
              out at{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f19a3e] hover:underline"
              >
                Google Ads Settings
              </a>{' '}
              and via our cookie consent banner (where shown).
            </p>
          </section>

          {/* 11. PIPA */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              11. Rights of Users in the Republic of Korea (PIPA)
            </h2>
            <p>
              inkPEEK is operated from the Republic of Korea and complies with the Personal
              Information Protection Act (PIPA, 개인정보보호법). Korean users have the right to
              access, correct, delete, and suspend the processing of their personal information, and
              to lodge a complaint with the{' '}
              <strong className="text-[#fafafa]">
                Personal Information Protection Commission (개인정보보호위원회)
              </strong>{' '}
              or the{' '}
              <strong className="text-[#fafafa]">
                Korea Internet &amp; Security Agency Personal Information Infringement Report Center
              </strong>{' '}
              (
              <a
                href="https://privacy.kisa.or.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f19a3e] hover:underline"
              >
                privacy.kisa.or.kr
              </a>
              , 국번없이 118).
            </p>
          </section>

          {/* 12. Children's Privacy */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">12. Children&apos;s Privacy</h2>
            <p>
              inkPEEK is not intended for children under the age of 13 (or the equivalent minimum
              age in your jurisdiction, such as 14 in the Republic of Korea or 16 in some parts of
              the EEA). We do not knowingly collect data from anyone below that age. If you believe a
              child has used our service, please contact us and we will take appropriate action.
            </p>
          </section>

          {/* 13. International Data Transfers */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">
              13. International Data Transfers
            </h2>
            <p>
              inkPEEK is operated from the Republic of Korea, and our service providers (Vercel,
              Replicate, Google) operate globally. By using our service, you understand that your data
              may be processed in the Republic of Korea, the United States, the European Union, and
              other countries where our service providers operate. Where required, our providers rely
              on lawful transfer mechanisms such as Standard Contractual Clauses.
            </p>
          </section>

          {/* 14. Security */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">14. Security</h2>
            <p>
              We use HTTPS for all data in transit. inkPEEK does not store your images — they are
              handled in memory and forwarded to Replicate for processing, where prediction data is
              automatically deleted about an hour later. No method of transmission or storage is
              100% secure, however, and we cannot guarantee absolute security.
            </p>
          </section>

          {/* 15. Changes to This Policy */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">15. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When we do, we will revise the
              &quot;Last updated&quot; date at the top of this page. Material changes will be
              announced on the site. Continued use of inkPEEK after changes means you accept the
              updated policy.
            </p>
          </section>

          {/* 16. Contact */}
          <section>
            <h2 className="text-xl font-bold text-[#fafafa] mb-3">16. Contact</h2>
            <p className="mb-3">
              For any questions, concerns, or requests regarding this Privacy Policy or your data,
              please contact:
            </p>
            <div className="p-4 bg-[#232329] rounded-xl border border-white/10">
              <p className="text-[#fafafa] font-semibold">inkPEEK</p>
              <p className="text-sm text-[#a1a1aa] mt-1">Data Controller</p>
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
