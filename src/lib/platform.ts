// Which eye-dm build fits the visitor's computer.

export type Build = 'mac-arm' | 'mac-intel' | 'windows';
export type Platform = Build | 'other'; // phones, Linux: show every build

export const BUILDS: Build[] = ['mac-arm', 'mac-intel', 'windows'];

export const LABELS: Record<Build, { name: string; short: string; note: string }> = {
	'mac-arm': { name: 'Mac with Apple silicon', short: 'Apple silicon', note: 'M1 and later' },
	'mac-intel': { name: 'Mac with Intel', short: 'Intel Mac', note: 'Most Macs from before 2021' },
	windows: { name: 'Windows', short: 'Windows', note: 'Windows 10 and 11, 64-bit' }
};

type Hints = {
	userAgent: string;
	uaPlatform?: string; // navigator.userAgentData.platform (Chromium)
	architecture?: string; // userAgentData high-entropy value: "arm" or "x86"
	maxTouchPoints?: number;
	gpu?: string; // WebGL's unmasked renderer, where the browser shares it
};

/// Pure, so it can be tested: the browser-specific lookups happen in detect().
export function classify({ userAgent, uaPlatform, architecture, maxTouchPoints = 0, gpu = '' }: Hints): Platform {
	const ua = userAgent.toLowerCase();
	// iPads ask for the desktop site and say "Macintosh"; only they have a touch screen.
	if (/iphone|ipad|android/.test(ua) || (/macintosh/.test(ua) && maxTouchPoints > 1)) return 'other';
	const p = (uaPlatform ?? '').toLowerCase();
	if (p === 'windows' || /windows nt/.test(ua)) return 'windows';
	if (p === 'macos' || /macintosh|mac os x/.test(ua)) {
		if (architecture === 'x86') return 'mac-intel';
		if (architecture === 'arm') return 'mac-arm';
		if (/intel/i.test(gpu)) return 'mac-intel';
		// Safari and Firefox hide the chip; nearly every Mac sold since 2021 has Apple silicon.
		return 'mac-arm';
	}
	return 'other';
}

/// Can we tell the Mac's chip for sure? If not, the page also offers the other Mac build prominently.
export function chipKnown({ architecture, gpu = '' }: Pick<Hints, 'architecture' | 'gpu'>): boolean {
	return architecture === 'arm' || architecture === 'x86' || /intel|apple m\d/i.test(gpu);
}

function webglRenderer(): string {
	try {
		const gl = document.createElement('canvas').getContext('webgl');
		const ext = gl?.getExtension('WEBGL_debug_renderer_info');
		return ext ? String(gl!.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
	} catch {
		return '';
	}
}

export async function detect(): Promise<{ platform: Platform; sure: boolean }> {
	const uaData = (navigator as Navigator & {
		userAgentData?: { platform: string; getHighEntropyValues(h: string[]): Promise<{ architecture?: string }> };
	}).userAgentData;
	let architecture: string | undefined;
	try {
		architecture = (await uaData?.getHighEntropyValues(['architecture']))?.architecture;
	} catch {
		/* the browser declined: fall back to the other hints */
	}
	const hints: Hints = {
		userAgent: navigator.userAgent,
		uaPlatform: uaData?.platform,
		architecture,
		maxTouchPoints: navigator.maxTouchPoints
	};
	const platform = classify(hints);
	if (!platform.startsWith('mac') || architecture) return { platform, sure: true };
	hints.gpu = webglRenderer();
	return { platform: classify(hints), sure: chipKnown(hints) };
}
