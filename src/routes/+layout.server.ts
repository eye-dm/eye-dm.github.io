import { siteUrl } from '#lib/server/site-url.ts';

export const prerender = true;
export const trailingSlash = 'never';

export function load() {
	return { siteUrl: siteUrl() };
}
