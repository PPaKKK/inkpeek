// Canonical site URL. Override with NEXT_PUBLIC_SITE_URL (e.g. a custom domain)
// without touching code; falls back to the Vercel deployment.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://inkpeek.vercel.app'
).replace(/\/$/, '');
