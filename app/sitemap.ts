import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { STYLE_INDEX } from '@/lib/tattoo-styles';
import { PREVIEW_SPOT_SLUGS } from '@/lib/preview-spots';

// Indexable pages. The tool entry (/upload) is included — it is the core of
// the site. Mid-flow screens (/body, /editor) are noindex and stay out.
const LAST_MOD = '2026-08-05';

const GUIDE_SLUGS = [
  'tattoo-aftercare',
  'tattoo-pain',
  'tattoo-removal-coverup',
  'tattoo-cost',
];

// Tool-usage guides live in the preview section and rank with it.
const PREVIEW_GUIDE_SLUGS = ['tattoo-size', 'show-your-artist', 'placement-comparison', 'realistic-blending'];

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${SITE_URL}${path}`;

  const core: MetadataRoute.Sitemap = [
    { url: u('/'), lastModified: LAST_MOD, changeFrequency: 'weekly', priority: 1 },
    { url: u('/upload'), lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.9 },
    { url: u('/preview'), lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.9 },
    { url: u('/about'), lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/guides'), lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/tattoo-styles'), lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/contact'), lastModified: LAST_MOD, changeFrequency: 'yearly', priority: 0.3 },
    { url: u('/privacy'), lastModified: LAST_MOD, changeFrequency: 'yearly', priority: 0.3 },
    { url: u('/terms'), lastModified: LAST_MOD, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const previews: MetadataRoute.Sitemap = [
    ...PREVIEW_SPOT_SLUGS.map((slug) => ({
      url: u(`/preview/${slug}`),
      lastModified: LAST_MOD,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...PREVIEW_GUIDE_SLUGS.map((slug) => ({
      url: u(`/preview/guides/${slug}`),
      lastModified: LAST_MOD,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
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

  return [...core, ...previews, ...guides, ...styles];
}
