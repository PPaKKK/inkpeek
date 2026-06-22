import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { STYLE_INDEX } from '@/lib/tattoo-styles';

// Content pages only. Tool screens (/upload, /body, /editor) are intentionally
// excluded — they hold little publisher content and are blocked in robots.ts.
const LAST_MOD = '2026-06-22';

const GUIDE_SLUGS = [
  'tattoo-aftercare',
  'tattoo-pain',
  'tattoo-removal-coverup',
  'tattoo-cost',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${SITE_URL}${path}`;

  const core: MetadataRoute.Sitemap = [
    { url: u('/'), lastModified: LAST_MOD, changeFrequency: 'weekly', priority: 1 },
    { url: u('/about'), lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/guides'), lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/tattoo-styles'), lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/contact'), lastModified: LAST_MOD, changeFrequency: 'yearly', priority: 0.3 },
    { url: u('/privacy'), lastModified: LAST_MOD, changeFrequency: 'yearly', priority: 0.3 },
    { url: u('/terms'), lastModified: LAST_MOD, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const guides: MetadataRoute.Sitemap = GUIDE_SLUGS.map((slug) => ({
    url: u(`/guides/${slug}`),
    lastModified: LAST_MOD,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const styles: MetadataRoute.Sitemap = Object.keys(STYLE_INDEX).map((slug) => ({
    url: u(`/tattoo-styles/${slug}`),
    lastModified: LAST_MOD,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...core, ...guides, ...styles];
}
