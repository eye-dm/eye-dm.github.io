// The hero demo as a pure function of time: frame(t) says where the camera, the cursor and every
// window are at t milliseconds. The component only draws it, so pause, loop and reduced motion
// are just a matter of which t to show.

export const DURATION = 15000;
export const STAGE = { w: 1280, h: 800 };
export const CONNECTIONS = 8;
export const FILE = {
	name: 'ubuntu-24.04.1-desktop-amd64.iso',
	url: 'https://releases.ubuntu.com/24.04/ubuntu-24.04.1-desktop-amd64.iso',
	bytes: 6_114_656_256
};

// Where things are on the stage (px). The demo's CSS uses fixed sizes so these stay true.
export const SPOTS = {
	addUrl: { x: 528, y: 80 },
	start: { x: 796, y: 510 },
	dialog: { x: 640, y: 420 },
	list: { x: 700, y: 200 },
	rest: { x: 1010, y: 690 }
};

type Cam = { x: number; y: number; s: number };
type Point = { x: number; y: number };

export const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const span = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

/// Piecewise eased interpolation between [time, value] keys.
function track<T extends Record<string, number>>(keys: [number, T][], t: number): T {
	if (t <= keys[0][0]) return keys[0][1];
	for (let i = 1; i < keys.length; i++) {
		const [t1, b] = keys[i];
		if (t <= t1) {
			const [t0, a] = keys[i - 1];
			const u = ease(span(t, t0, t1));
			return Object.fromEntries(Object.keys(a).map((k) => [k, a[k] + (b[k] - a[k]) * u])) as T;
		}
	}
	return keys[keys.length - 1][1];
}

const CAMERA: [number, Cam][] = [
	[0, { x: 640, y: 400, s: 1 }],
	[900, { x: 640, y: 400, s: 1 }],
	[1700, { x: 600, y: 230, s: 1.45 }],
	[2600, { x: 660, y: 420, s: 1.5 }],
	[3900, { x: 700, y: 450, s: 1.55 }],
	[4700, { x: 640, y: 400, s: 1.75 }],
	[9900, { x: 640, y: 400, s: 1.75 }],
	[11000, { x: 640, y: 400, s: 1 }]
];

const CURSOR: [number, Point][] = [
	[0, { x: 1180, y: 760 }],
	[400, { x: 1180, y: 760 }],
	[1450, SPOTS.addUrl],
	[2700, SPOTS.addUrl],
	[3550, SPOTS.start],
	[4300, SPOTS.start],
	[5200, SPOTS.rest],
	[10600, SPOTS.rest],
	[11600, { x: 470, y: 157 }],
	[DURATION, { x: 470, y: 157 }]
];

export const CLICKS = [1550, 3700, 11800];
const T = { infoIn: 1700, checked: 2700, progressIn: 3850, start: 4300, done: 9800, close: 10500, rowIn: 4000, fadeOut: 14300 };

// Connections finish at different moments, like real ones; each reaches 1 at the end.
const RATES = [1.6, 1.15, 2.1, 0.9, 1.35, 1.8, 1.05, 2.4];
export function parts(u: number): number[] {
	return RATES.map((r) => 1 - Math.pow(1 - clamp01(u), r));
}

export type Frame = {
	cam: Cam;
	cursor: Point & { pressed: boolean; ripple: number }; // ripple: 0..1 after a click, else -1
	info: number; // File Info window: 0 hidden .. 1 shown
	checked: boolean; // File Info finished checking the address
	progress: number; // progress window: 0 hidden .. 1 shown
	parts: number[];
	pct: number;
	speed: number; // bytes per second
	complete: boolean;
	row: number; // the new row in the list: 0 absent .. 1 in place
	selected: boolean;
	fade: number; // end of the loop: 0 .. 1 faded out
};

export function frame(t: number): Frame {
	t = ((t % DURATION) + DURATION) % DURATION;
	const since = CLICKS.map((c) => t - c).filter((d) => d >= 0 && d < 450);
	const ripple = since.length ? since[0] / 450 : -1;
	const u = ease(span(t, T.start, T.done));
	const ps = parts(u);
	const pct = ps.reduce((a, b) => a + b, 0) / ps.length;
	// About 40 MB/s, wobbling like a real line; 0 before the start and after the end.
	const running = t > T.start && t < T.done;
	const speed = running ? 40e6 + 6e6 * Math.sin(t / 310) + 3e6 * Math.sin(t / 97) : 0;
	return {
		cam: track(CAMERA, t),
		cursor: { ...track(CURSOR, t), pressed: ripple >= 0 && ripple < 0.3, ripple },
		info: t < T.progressIn ? ease(span(t, T.infoIn, T.infoIn + 260)) : 1 - span(t, T.progressIn, T.progressIn + 180),
		checked: t >= T.checked,
		progress: t < T.close ? ease(span(t, T.progressIn, T.progressIn + 280)) : 1 - ease(span(t, T.close, T.close + 260)),
		parts: ps,
		pct,
		speed,
		complete: t >= T.done,
		row: ease(span(t, T.rowIn, T.rowIn + 420)),
		selected: t >= CLICKS[2],
		fade: Math.max(span(t, T.fadeOut, DURATION), 1 - span(t, 0, 400))
	};
}

/// The camera as a CSS transform of the stage (origin top left), never showing past its edges.
export function cameraTransform({ x, y, s }: Cam): string {
	const tx = Math.min(0, Math.max(STAGE.w - STAGE.w * s, STAGE.w / 2 - x * s));
	const ty = Math.min(0, Math.max(STAGE.h - STAGE.h * s, STAGE.h / 2 - y * s));
	return `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`;
}

/// A representative still for reduced motion: mid-download, everything in view.
export const STILL = 7000;
