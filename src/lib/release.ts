// The latest eye-dm release on GitHub (public repo eye-dm/releases) and its installer per build.
import type { Build } from './platform';

export const REPO = 'eye-dm/releases';
export const RELEASES_PAGE = `https://github.com/${REPO}/releases/latest`;
const API = `https://api.github.com/repos/${REPO}/releases/latest`;

export type Release = { version: string; links: Record<Build, string> };

type Asset = { name: string; browser_download_url: string };

// Installer names come from the CI build: eye-dm_<version>_aarch64.dmg, _x64.dmg, _x64-setup.exe.
const PATTERNS: Record<Build, RegExp> = {
	'mac-arm': /_aarch64\.dmg$/,
	'mac-intel': /_x64\.dmg$/,
	windows: /_x64-setup\.exe$/
};

/// Every build gets a link: its installer, or the release page when the installer is missing.
export function fromGitHub(json: { tag_name?: string; assets?: Asset[] }): Release {
	const assets = json.assets ?? [];
	const link = (b: Build) => assets.find((a) => PATTERNS[b].test(a.name))?.browser_download_url ?? RELEASES_PAGE;
	return {
		version: (json.tag_name ?? '').replace(/^v/, ''),
		links: { 'mac-arm': link('mac-arm'), 'mac-intel': link('mac-intel'), windows: link('windows') }
	};
}

export const FALLBACK: Release = fromGitHub({});

export async function latest(fetcher: typeof fetch = fetch): Promise<Release> {
	try {
		const res = await fetcher(API, { headers: { accept: 'application/vnd.github+json' } });
		return res.ok ? fromGitHub(await res.json()) : FALLBACK;
	} catch {
		return FALLBACK;
	}
}
