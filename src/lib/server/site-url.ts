// The site's public address. Vercel sets VERCEL_PROJECT_PRODUCTION_URL during builds (the custom
// domain once there is one, else <project>.vercel.app); SITE_URL overrides it anywhere else.
export function siteUrl(): string {
	const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
	return (process.env.SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:4173')).replace(/\/$/, '');
}
