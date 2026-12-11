import { latest } from '#lib/release.ts';

// Prerendered: the download links in the HTML are those of the latest release at build time;
// the page refreshes them in the browser.
export async function load({ fetch }) {
	return { release: await latest(fetch) };
}
