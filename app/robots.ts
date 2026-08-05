import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Nothing is robots-blocked. Mid-flow tool screens (/body, /editor) are
      // kept out of search with a noindex meta tag instead — a robots block
      // would stop crawlers from ever seeing that tag.
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
