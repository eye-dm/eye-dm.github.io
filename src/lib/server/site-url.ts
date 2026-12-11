// The site's public address: SITE_URL (set by the GitHub Pages workflow), or Vercel's
// VERCEL_PROJECT_PRODUCTION_URL when built there.
export function siteUrl(): string {
	const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
	return (process.env.SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:4173')).replace(/\/$/, '');
}
