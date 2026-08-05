import { SITE_URL } from '@/lib/site';

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Article schema for a guide page. Dates are ISO strings (YYYY-MM-DD). */
export function articleJsonLd(opts: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    mainEntityOfPage: `${SITE_URL}${opts.path}`,
    author: { '@type': 'Organization', name: 'inkPEEK', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'inkPEEK', url: SITE_URL },
  };
}

/** FAQPage schema from plain-text Q&A pairs. */
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
