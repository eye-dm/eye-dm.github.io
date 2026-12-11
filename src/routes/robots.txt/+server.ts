import { siteUrl } from '#lib/server/site-url.ts';

export const prerender = true;

export function GET() {
	return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${siteUrl()}/sitemap.xml\n`, { headers: { 'content-type': 'text/plain' } });
}
