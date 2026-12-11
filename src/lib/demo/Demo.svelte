<script lang="ts">
	// The hero's product demo: eye-dm's own main window, File Info and progress windows, played like
	// a screen recording. frame(t) (timeline.ts) decides everything; this only draws it.
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import FileIcon from './FileIcon.svelte';
	import { CONNECTIONS, DURATION, FILE, STAGE, STILL, cameraTransform, frame } from './timeline';

	let t = $state(0);
	let playing = $state(false);
	let width = $state(STAGE.w);
	let visible = true;
	let reduced = $state(false);
	let frozen = $state(false); // ?demo=<ms>: a still for screenshots, no controls

	const f = $derived(frame(t));
	// Reduced motion shows a still with the whole window in view.
	const cam = $derived(reduced && !playing ? { x: STAGE.w / 2, y: STAGE.h / 2, s: 1 } : f.cam);

	onMount(() => {
		const mq = matchMedia('(prefers-reduced-motion: reduce)');
		reduced = mq.matches;
		// ?demo=<ms> freezes the demo at that moment (screenshots, checks).
		const at = new URLSearchParams(location.search).get('demo');
		if (at !== null) {
			t = Number(at) || 0;
			frozen = true;
		}
		else if (reduced) t = STILL;
		else playing = true;
		let last = performance.now();
		let raf = 0;
		const tick = (now: number) => {
			if (playing && visible && !document.hidden) t = (t + Math.min(now - last, 100)) % DURATION;
			last = now;
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});

	// Only animate while on screen.
	function watch(node: HTMLElement) {
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
		io.observe(node);
		return { destroy: () => io.disconnect() };
	}

	const num = (digits: number) => new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
	const size = (b: number) => (b >= 1e9 ? `${num(2).format(b / 1e9)} GB` : `${num(1).format(b / 1e6)} MB`);
	const percent = (u: number) => `${Math.floor(u * 100)}%`;
	function left(bytes: number, speed: number) {
		const s = Math.round(bytes / speed);
		return s >= 60 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${s} s`;
	}

	const ROWS = [
		{ name: 'Blender-4.3-macos-arm64.dmg', size: 364_904_448 },
		{ name: 'Podcast Episode 112.mp3', size: 58_720_256 },
		{ name: 'Annual Report 2026.pdf', size: 4_194_304 },
		{ name: 'node-v22.12.0.pkg', size: 79_691_776, paused: 0.33 },
		{ name: 'Big Buck Bunny 4K.mp4', size: 1_288_490_188 }
	];
	const TOOLS = [
		['add', 'Add URL'], ['resume', 'Resume'], ['stop', 'Stop'], ['stopAll', 'Stop All'], ['trash', 'Delete'],
		['deleteCompleted', 'Delete Completed'], ['startQueue', 'Start Queue'], ['scheduler', 'Scheduler'], ['more', 'More']
	];
	const CATS = [['Compressed', 0], ['Documents', 1], ['Music', 1], ['Programs', 0], ['Video', 1]] as const;
	const added = $derived(f.row > 0.5 ? 1 : 0);
	const done = $derived(f.pct * FILE.bytes);
</script>

<figure class="demo" use:watch>
	<figcaption class="visually-hidden">A short recording of eye-dm: a link is added, checked, then downloaded over 8 connections at about 40 MB/s, and appears in the list as complete.</figcaption>
	<div class="fit" bind:clientWidth={width} style:aspect-ratio="{STAGE.w} / {STAGE.h}">
		<div class="stage" aria-hidden="true" style:transform="scale({width / STAGE.w})">
			<div class="camera" style:transform={cameraTransform(cam)}>
				<div class="app-ui window main-window">
					<aside class="sidebar">
						<div class="lights"><i></i><i></i><i></i></div>
						<ul class="tree">
							<li class="node selected"><Icon name="all" /><span class="node-title">All Downloads</span><span class="count">{5 + added}</span></li>
							{#each CATS as [c, n] (c)}<li class="node sub"><Icon name={c} /><span class="node-title">{c}</span><span class="count">{n || ''}</span></li>{/each}
							<li class="node"><Icon name="unfinished" /><span class="node-title">Unfinished</span><span class="count">{f.complete ? 1 : 1 + added}</span></li>
							<li class="node"><Icon name="finished" /><span class="node-title">Finished</span><span class="count">{f.complete ? 5 : 4}</span></li>
							<li class="node"><Icon name="queues" /><span class="node-title">Queues</span></li>
							<li class="node sub"><Icon name="queue" /><span class="node-title">Main Download Queue</span></li>
							<li class="node sub"><Icon name="sync" /><span class="node-title">Synchronization Queue</span></li>
							<li class="node"><Icon name="projects" /><span class="node-title">Grabber Projects</span></li>
						</ul>
					</aside>
					<section class="main">
						<header class="toolbar">
							<div class="title"><h3>eye-dm</h3><p>All Downloads · {5 + added} items</p></div>
							<div class="tools">
								{#each TOOLS as [icon, label], i (label)}
									<span class="tool" class:off={i > 0 && i < 4} class:hot={i === 0 && t > 1300 && t < 1800}><Icon name={icon} size={22} /><span>{label}</span></span>
								{/each}
							</div>
							<div class="search"><Icon name="search" size={14} />Search</div>
						</header>
						<div class="table">
							<div class="thead"><span>Q</span><span>File Name</span><span class="end">Size</span><span>Status</span><span>Time Left</span><span>Transfer Rate</span></div>
							<div class="rows">
								<div class="tr" class:selected={f.selected} style:opacity={f.row} style:transform="translateY({(f.row - 1) * 8}px)">
									<span></span>
									<span class="cell"><FileIcon name={FILE.name} /><span class="fname">{FILE.name}</span></span>
									<span class="end">{size(FILE.bytes)}</span>
									<span class="cell">
										{#if f.complete}<Icon name="complete" size={15} />Complete
										{:else}<span class="bar running"><span style:transform="scaleX({f.pct})"></span></span>{percent(f.pct)}{/if}
									</span>
									<span>{f.speed ? left(FILE.bytes - done, f.speed) : ''}</span>
									<span>{f.speed ? `${num(1).format(f.speed / 1e6)} MB/s` : ''}</span>
								</div>
								{#each ROWS as r, i (r.name)}
									<div class="tr" style:transform="translateY({(i + f.row) * 26}px)">
										<span></span>
										<span class="cell"><FileIcon name={r.name} /><span class="fname">{r.name}</span></span>
										<span class="end">{size(r.size)}</span>
										<span class="cell">
											{#if r.paused}<span class="bar"><span style:transform="scaleX({r.paused})"></span></span>Paused 33%
											{:else}<Icon name="complete" size={15} />Complete{/if}
										</span>
										<span></span><span></span>
									</div>
								{/each}
							</div>
						</div>
						<footer class="statusbar"><span>{f.speed ? `Downloading 1 · ${num(1).format(f.speed / 1e6)} MB/s` : `Idle · ${f.complete ? 5 : 4} of ${5 + added} complete`}</span><span class="cell"><Icon name="gauge" size={14} />No speed limit</span></footer>
					</section>
				</div>

				{#if f.info > 0}
					<div class="app-ui window dialog info" style:opacity={f.info} style:transform="translate(-50%, -50%) scale({0.96 + 0.04 * f.info})">
						<div class="titlebar"><div class="lights"><i></i><i></i><i></i></div>Download File Info</div>
						<div class="body">
							<div class="header"><FileIcon name={f.checked ? FILE.name : ''} size={40} /><div><h3>{f.checked ? FILE.name : 'Checking…'}</h3><p class="secondary">{f.checked ? `${size(FILE.bytes)} · resumable` : 'Checking size…'}</p></div></div>
							<div class="grid">
								<span class="label">Address:</span><span class="value">{FILE.url}</span>
								<span class="label">Category:</span><span class="field">General</span>
								<span class="label">Save as:</span><span class="field">/Users/you/Downloads/{f.checked ? FILE.name : ''}</span>
							</div>
							<div class="buttons"><span class="btn">Download Later</span><span class="spacer"></span><span class="btn">Cancel</span><span class="btn primary" class:down={f.cursor.pressed && t < 4000}>Start Download</span></div>
						</div>
					</div>
				{/if}

				{#if f.progress > 0}
					<div class="app-ui window dialog progress" style:opacity={f.progress} style:transform="translate(-50%, -50%) scale({0.96 + 0.04 * f.progress})">
						<div class="titlebar"><div class="lights"><i></i><i></i><i></i></div>{percent(f.pct)} {FILE.name}</div>
						<div class="body">
							<div class="header"><FileIcon name={FILE.name} size={40} /><div><h3>{FILE.name}</h3><p class="secondary">{FILE.url}</p></div></div>
							<div class="numbers"><span class="figure">{percent(f.pct)}</span><span class="secondary">{size(done)} of {size(FILE.bytes)}{f.speed ? ` · ${num(1).format(f.speed / 1e6)} MB/s · ${left(FILE.bytes - done, f.speed)} left` : ''}</span></div>
							<div class="segments">
								{#each f.parts as p, i (i)}<span style:left="{(i * 100) / CONNECTIONS}%" style:transform="scaleX({p})"></span>{/each}
							</div>
							<div class="details secondary"><span>{f.complete ? 'Complete' : f.speed ? 'Downloading' : 'Connecting…'}</span><span>Resume: yes</span><span>Connections: {f.complete ? 0 : CONNECTIONS}</span></div>
							<div class="buttons"><span class="btn">Hide</span><span class="spacer"></span><span class="btn">Pause</span><span class="btn">Cancel</span></div>
						</div>
					</div>
				{/if}

				<div class="cursor" style:transform="translate({f.cursor.x}px, {f.cursor.y}px)">
					{#if f.cursor.ripple >= 0}<span class="ripple" style:opacity={1 - f.cursor.ripple} style:transform="translate(-50%, -50%) scale({0.4 + f.cursor.ripple})"></span>{/if}
					<svg width="26" height="26" viewBox="0 0 24 24" style:transform="scale({f.cursor.pressed ? 0.85 : 1})"><path d="M5 2.5v17.2l4.3-4.1 2.8 6.4 3-1.3-2.8-6.3h6z" fill="#000" stroke="#fff" stroke-width="1.4" stroke-linejoin="round" /></svg>
				</div>
			</div>
			<div class="fade" style:opacity={reduced && !playing ? 0 : f.fade}></div>
		</div>
	</div>
	{#if !frozen}<button class="play" onclick={() => (playing = !playing)} aria-label={playing ? 'Pause the demo' : 'Play the demo'}>
		{#if playing}<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 2h3v10H3zM8 2h3v10H8z" fill="currentColor" /></svg>
		{:else}<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 2v10l8.5-5z" fill="currentColor" /></svg>{/if}
	</button>{/if}
</figure>

<style>
	.demo { position: relative; margin: 0; }
	.fit { position: relative; width: 100%; overflow: hidden; border-radius: clamp(10px, 1.6vw, 18px); box-shadow: 0 30px 80px -20px rgb(10 20 60 / 0.55), 0 0 0 1px rgb(255 255 255 / 0.18); }
	.stage { position: absolute; top: 0; left: 0; width: 1280px; height: 800px; transform-origin: 0 0; overflow: hidden;
		background: radial-gradient(120% 90% at 15% 10%, #9cc4ff 0%, transparent 55%), radial-gradient(100% 80% at 90% 100%, #ffb4a8 0%, transparent 55%), linear-gradient(160deg, #e8f0ff, #f6e9ff); }
	.camera { position: absolute; inset: 0; transform-origin: 0 0; }
	.fade { position: absolute; inset: 0; background: #e8f0ff; pointer-events: none; }

	/* The app's own tokens and styles (eye-dm app/ui/style.css, light, macOS). */
	.app-ui {
		--font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', system-ui, sans-serif;
		--bg: #fff; --fg: #1d1d1f; --secondary: #6e6e73; --line: #e3e3e6; --stripe: #f4f5f5; --sidebar: #e9e9eb;
		--hover: rgb(0 0 0 / 0.05); --accent: #007aff; --selection: #007aff; --bar-track: #e3e3e6; --bar-fill: #9a9aa0;
		--bar-running: #007aff; --success: #28a745; --button-line: #cfcfd3; --file-bg: #fbfbfc; --file-line: #b5b5ba;
		font: 13px/1.35 var(--font); color: var(--fg); background: var(--bg); text-align: left; letter-spacing: 0;
	}
	.window { position: absolute; border-radius: 12px; overflow: hidden; box-shadow: 0 24px 60px rgb(20 30 70 / 0.28), 0 0 0 0.5px rgb(0 0 0 / 0.25); }
	.main-window { left: 60px; top: 50px; width: 1160px; height: 700px; display: grid; grid-template-columns: 236px 1fr; }
	.lights { display: flex; gap: 8px; }
	.lights i { width: 12px; height: 12px; border-radius: 50%; background: #ff5f57; box-shadow: inset 0 0 0 0.5px rgb(0 0 0 / 0.15); }
	.lights i:nth-child(2) { background: #febc2e; }
	.lights i:nth-child(3) { background: #28c840; }

	.sidebar { background: var(--sidebar); border-right: 1px solid var(--line); padding: 18px 8px; }
	.sidebar .lights { padding: 0 0 22px 12px; }
	.tree { list-style: none; margin: 0; padding: 0; }
	.node { display: flex; align-items: center; gap: 6px; height: 28px; padding: 0 8px 0 10px; border-radius: 6px; white-space: nowrap; }
	.node.sub { padding-left: 34px; }
	.node :global(.icon) { color: var(--secondary); }
	.node.selected { background: var(--selection); color: #fff; }
	.node.selected :global(.icon), .node.selected .count { color: #fff; }
	.node-title { flex: 1; overflow: hidden; text-overflow: ellipsis; }
	.count { color: var(--secondary); font-size: 12px; font-variant-numeric: tabular-nums; }

	.main { display: grid; grid-template-rows: 64px 1fr 30px; min-width: 0; }
	.toolbar { display: flex; align-items: center; gap: 12px; padding: 0 14px 0 18px; border-bottom: 1px solid var(--line); }
	.title { width: 170px; flex: none; }
	.title h3 { margin: 0; font-size: 15px; font-weight: 700; }
	.title p { margin: 0; font-size: 12px; color: var(--secondary); }
	.tools { display: flex; flex: 1; min-width: 0; overflow: hidden; }
	.tool { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 4px 7px; border-radius: 6px; color: var(--secondary); white-space: nowrap; flex: none; }
	.tool:first-child { width: 64px; padding: 4px 0; }
	.tool span { font-size: 11px; }
	.tool.off { opacity: 0.38; }
	.tool.hot { background: var(--hover); color: var(--fg); }
	.search { display: flex; align-items: center; gap: 6px; background: var(--hover); border-radius: 7px; padding: 5px 8px; width: 130px; flex: none; color: var(--secondary); }

	.table { position: relative; overflow: hidden; font-variant-numeric: tabular-nums;
		background: repeating-linear-gradient(var(--bg) 0 26px, var(--stripe) 26px 52px) 0 30px / 100% 52px no-repeat; background-repeat: repeat-y; }
	.thead, .tr { display: grid; grid-template-columns: 30px minmax(0, 1fr) 90px 190px 110px 110px; align-items: center; }
	.thead { height: 30px; border-bottom: 1px solid var(--line); font-weight: 500; background: var(--bg); position: relative; z-index: 1; }
	.thead span + span { border-left: 1px solid var(--line); }
	.thead span:first-child, .tr > span:first-child { padding: 0; text-align: center; }
	.thead span, .tr > span { padding: 0 10px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.end { text-align: right; }
	.rows { position: relative; }
	.tr { position: absolute; left: 0; right: 0; top: 0; height: 26px; }
	.tr:first-child { position: relative; }
	.tr.selected { background: var(--selection); color: #fff; }
	.cell { display: flex; align-items: center; gap: 8px; min-width: 0; }
	.fname { overflow: hidden; text-overflow: ellipsis; }
	.bar { flex: 0 0 88px; height: 8px; border-radius: 4px; background: var(--bar-track); overflow: hidden; }
	.bar span { display: block; height: 100%; background: var(--bar-fill); border-radius: 4px; transform-origin: 0 50%; }
	.bar.running span { background: var(--bar-running); }
	.statusbar { display: flex; align-items: center; justify-content: space-between; padding: 0 12px 0 18px; border-top: 1px solid var(--line); font-size: 12px; color: var(--secondary); background: var(--bg); position: relative; z-index: 1; }

	.dialog { left: 640px; top: 420px; transform-origin: center; }
	.dialog.info { width: 480px; height: 248px; }
	.dialog.progress { width: 540px; height: 254px; }
	.titlebar { position: relative; height: 32px; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 13px; color: var(--secondary); border-bottom: 1px solid var(--line); }
	.titlebar .lights { position: absolute; left: 12px; top: 10px; }
	.body { padding: 16px 22px 18px; display: flex; flex-direction: column; gap: 13px; }
	.header { display: flex; gap: 12px; align-items: center; min-width: 0; }
	.header > div { min-width: 0; }
	.header h3 { margin: 0; font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.header p { margin: 0; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.secondary { color: var(--secondary); }
	.grid { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 8px 10px; align-items: center; }
	.label { text-align: right; }
	.value, .field { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.field { border: 1px solid var(--button-line); border-radius: 6px; padding: 3px 8px; }
	.buttons { display: flex; gap: 8px; margin-top: 2px; }
	.spacer { flex: 1; }
	.btn { border: 1px solid var(--button-line); border-radius: 6px; padding: 4px 14px; min-width: 84px; text-align: center; background: var(--bg); }
	.btn.primary { background: var(--accent); border-color: var(--accent); color: #fff; width: 124px; }
	.btn.down { filter: brightness(0.85); }
	.numbers { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; font-size: 12px; font-variant-numeric: tabular-nums; }
	.figure { font-size: 26px; font-weight: 600; }
	.segments { position: relative; height: 14px; border-radius: 4px; background: var(--bar-track); overflow: hidden; }
	.segments span { position: absolute; top: 0; bottom: 0; width: 12.5%; background: var(--bar-running); transform-origin: 0 50%; box-shadow: inset -2px 0 0 rgb(0 0 0 / 0.25); }
	.details { display: flex; gap: 18px; font-size: 12px; }

	.cursor { position: absolute; left: -5px; top: -3px; pointer-events: none; z-index: 5; }
	.cursor svg { display: block; filter: drop-shadow(0 2px 3px rgb(0 0 0 / 0.3)); transform-origin: 5px 3px; }
	.ripple { position: absolute; left: 5px; top: 3px; width: 44px; height: 44px; border-radius: 50%; background: rgb(0 122 255 / 0.3); }

	.play { position: absolute; right: 12px; bottom: 12px; width: 34px; height: 34px; border-radius: 50%; border: 0; display: grid; place-items: center; cursor: pointer;
		color: #fff; background: rgb(15 23 42 / 0.55); backdrop-filter: blur(6px); transition: background-color 0.15s, transform 0.15s; touch-action: manipulation; }
	.play:hover { background: rgb(15 23 42 / 0.8); }
	.play:active { transform: scale(0.94); }
	.play:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
</style>
