import { describe, expect, it } from 'vitest';
import { chipKnown, classify } from './platform';
import { FALLBACK, RELEASES_PAGE, fromGitHub, latest } from './release';
import { DURATION, STAGE, cameraTransform, frame, parts } from './demo/timeline';

const MAC_SAFARI = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15';
const WIN_CHROME = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

describe('platform', () => {
	it('tells Apple silicon from Intel when Chromium says so', () => {
		expect(classify({ userAgent: MAC_SAFARI, uaPlatform: 'macOS', architecture: 'arm' })).toBe('mac-arm');
		expect(classify({ userAgent: MAC_SAFARI, uaPlatform: 'macOS', architecture: 'x86' })).toBe('mac-intel');
	});
	it('uses the GPU name when the architecture is hidden, else assumes Apple silicon', () => {
		expect(classify({ userAgent: MAC_SAFARI, gpu: 'Intel(R) Iris(TM) Plus Graphics' })).toBe('mac-intel');
		expect(classify({ userAgent: MAC_SAFARI, gpu: 'Apple GPU' })).toBe('mac-arm');
		expect(chipKnown({ gpu: 'Apple GPU' })).toBe(false);
		expect(chipKnown({ gpu: 'Apple M2 Pro' })).toBe(true);
	});
	it('knows Windows, and sends phones, iPads and Linux to the full list', () => {
		expect(classify({ userAgent: WIN_CHROME })).toBe('windows');
		expect(classify({ userAgent: MAC_SAFARI, maxTouchPoints: 5 })).toBe('other');
		expect(classify({ userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8)' })).toBe('other');
		expect(classify({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64) Firefox/133.0' })).toBe('other');
	});
});

describe('release', () => {
	const json = {
		tag_name: 'v0.1.23',
		assets: ['eye-dm_0.1.23_aarch64.dmg', 'eye-dm_0.1.23_x64.dmg', 'eye-dm_0.1.23_x64-setup.exe', 'eye-dm_0.1.23_x64_en-US.msi', 'eye-dm_0.1.23_aarch64.app.tar.gz'].map((name) => ({
			name,
			browser_download_url: `https://dl/${name}`
		}))
	};
	it('links each build to its installer', () => {
		expect(fromGitHub(json)).toEqual({
			version: '0.1.23',
			links: { 'mac-arm': 'https://dl/eye-dm_0.1.23_aarch64.dmg', 'mac-intel': 'https://dl/eye-dm_0.1.23_x64.dmg', windows: 'https://dl/eye-dm_0.1.23_x64-setup.exe' }
		});
	});
	it('falls back to the releases page when GitHub is unreachable', async () => {
		expect(await latest((() => Promise.reject(new Error('offline'))) as typeof fetch)).toEqual(FALLBACK);
		expect(FALLBACK.links.windows).toBe(RELEASES_PAGE);
	});
});

describe('demo timeline', () => {
	it('downloads every part, from nothing to complete', () => {
		expect(parts(0).every((p) => p === 0)).toBe(true);
		expect(parts(1).every((p) => p === 1)).toBe(true);
		expect(frame(0).pct).toBe(0);
		expect(frame(10000).pct).toBe(1);
		expect(frame(10000).complete).toBe(true);
	});
	it('progress only goes forward', () => {
		let last = 0;
		for (let t = 0; t < DURATION; t += 50) {
			const p = frame(t).pct;
			expect(p).toBeGreaterThanOrEqual(last);
			last = p;
		}
	});
	it('loops seamlessly: the end looks like the start', () => {
		expect(frame(DURATION).cam).toEqual(frame(0).cam);
		expect(frame(DURATION - 1).fade).toBeGreaterThan(0.99);
	});
	it('the camera never shows past the stage edges', () => {
		for (let t = 0; t < DURATION; t += 100) {
			const { cam } = frame(t);
			const [, tx, ty] = cameraTransform(cam).match(/translate\(([-\d.]+)px, ([-\d.]+)px\)/)!.map(Number);
			expect(tx).toBeLessThanOrEqual(0);
			expect(tx + STAGE.w * cam.s).toBeGreaterThanOrEqual(STAGE.w - 0.01);
			expect(ty + STAGE.h * cam.s).toBeGreaterThanOrEqual(STAGE.h - 0.01);
		}
	});
});
