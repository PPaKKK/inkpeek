// Canonical site URL. Override with NEXT_PUBLIC_SITE_URL without touching
// code; falls back to the custom domain so canonicals/sitemap stay correct
// even if the env var is missing.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://inkpeek.co'
).replace(/\/$/, '');
