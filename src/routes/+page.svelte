<script lang="ts">
	import { onMount } from 'svelte';
	import Demo from '#lib/demo/Demo.svelte';
	import DownloadButton from '#lib/DownloadButton.svelte';
	import MiniWindow from '#lib/MiniWindow.svelte';
	import OsLogo from '#lib/OsLogo.svelte';
	import { BUILDS, LABELS, type Build } from '#lib/platform.ts';
	import { RELEASES_PAGE } from '#lib/release.ts';
	import { start, visitor } from '#lib/visitor.svelte.ts';

	let { data } = $props();
	onMount(() => {
		start(data.release);
	});

	const release = $derived(visitor.release ?? data.release);
	const build = $derived<Build | null>(visitor.platform && visitor.platform !== 'other' ? visitor.platform : null);
	// A Mac whose chip we couldn't read: offer the other Mac build right under the button.
	const otherMac = $derived<Build | null>(build === 'mac-arm' && !visitor.sure ? 'mac-intel' : build === 'mac-intel' && !visitor.sure ? 'mac-arm' : null);
	const year = new Date().getFullYear();

	const FAQ = [
		{
			q: 'Which Mac download do I need?',
			a: 'Open the Apple menu › About This Mac. If it says “Chip: Apple M…”, take Apple silicon. If it says “Processor: … Intel”, take Intel. The page picks one for you when your browser shares it.'
		},
		{
			q: 'My Mac or Windows warns me when I open it. Is that expected?',
			a: 'Yes, for now: eye-dm isn’t signed with an Apple or Microsoft certificate yet. On a Mac, right-click the app and choose Open the first time. On Windows, choose More info › Run anyway if SmartScreen appears.'
		},
		{
			q: 'Which browsers does it work with?',
			a: 'Chrome, Edge, Brave, Vivaldi, Chromium and Firefox. eye-dm comes with its browser extension; the Browsers window sets it up. Downloads then go to eye-dm with your cookies, so links that need a login work.'
		},
		{
			q: 'How does it stay up to date?',
			a: 'eye-dm checks for a new version when it starts and every few hours, then asks before installing. The part that saves videos updates itself every day, since video sites change often.'
		},
		{
			q: 'Can I keep it from using all my bandwidth?',
			a: 'Yes. Set a speed limit from the status bar, a download limit in Options, or run a queue at night with the Scheduler.'
		}
	];
</script>

<svelte:head>
	<title>eye-dm: Fast Download Manager for Mac & Windows</title>
	<meta name="description" content="eye-dm downloads files over up to 32 connections, resumes after any interruption, takes over from your browser and saves videos. For Mac (Apple silicon and Intel) and Windows." />
	<meta property="og:title" content="eye-dm: Fast Download Manager for Mac & Windows" />
	<meta property="og:description" content="Faster downloads that survive anything, straight from your browser." />
	<meta property="og:type" content="website" />
</svelte:head>

<a class="skip" href="#main">Skip to Content</a>

<header class="hero">
	<nav class="wrap nav" aria-label="Main">
		<a class="brand" href="/" translate="no"><img src="/icon.svg" alt="" width="34" height="34" />eye-dm</a>
		<ul class="links">
			<li><a href="#features">Features</a></li>
			<li><a href="#questions">Questions</a></li>
		</ul>
		<a class="nav-cta" href="#download">Download</a>
	</nav>

	<div class="wrap hero-text">
		<p class="eyebrow">Download manager for Mac & Windows</p>
		<h1>Downloads That Finish Faster, and Always Finish.</h1>
		<p class="lede">
			<span translate="no">eye-dm</span> splits every file across up to 32&nbsp;connections, picks up where a broken download stopped, and takes over from your browser in one click.
		</p>
		<div class="cta">
			<DownloadButton {build} {release} tone="light" />
			<p class="cta-note">
				{#if otherMac}
					Not sure? <a href={release.links[otherMac]}>Get the {LABELS[otherMac].short} version</a>
				{:else}
					<a href="#download">Other platforms</a>
				{/if}
			</p>
		</div>
	</div>

	<div class="wrap demo-wrap">
		<Demo />
	</div>
	<svg class="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 64c180 40 360 56 560 36S960 20 1140 34s240 30 300 40v46H0z" fill="#fff" /></svg>
</header>

<main id="main">
	<section class="wrap cards" aria-label="Highlights">
		<article class="card">
			<span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M4 12h16M4 17h7" /><path d="M17 4l3 3-3 3" /></svg></span>
			<h2>Up to 32 Connections</h2>
			<p>Each file downloads in parts at once. When a part finishes early, its connection helps the slowest one.</p>
		</article>
		<article class="card">
			<span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7" /><path d="M20 4v5h-5" /></svg></span>
			<h2>Resumes After Anything</h2>
			<p>Lost Wi-Fi, a restart, a crash: eye-dm continues from the last byte it saved, not from zero.</p>
		</article>
		<article class="card">
			<span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg></span>
			<h2>Works With Your Browser</h2>
			<p>Chrome, Edge, Brave, Vivaldi and Firefox hand their downloads to eye-dm, cookies included.</p>
		</article>
	</section>

	<section id="features" class="wrap feature">
		<div class="feature-text">
			<p class="kicker">Videos</p>
			<h2>Save Videos in the Quality You Pick</h2>
			<p>Paste a video page or click Download Video in your browser. eye-dm reads the page, lists every quality, and joins the video and sound into one file.</p>
			<ul class="ticks">
				<li>YouTube and many other video sites</li>
				<li>Streaming video (HLS and DASH) saved as one file</li>
				<li>Pause and resume like any other download</li>
			</ul>
		</div>
		<MiniWindow title="Download Video">
			<div class="row"><span class="thumb"></span><span><strong>Big Buck Bunny 4K</strong><br /><span class="muted">10:34 · youtube.com</span></span></div>
			{#each [['2160p (4K) · MP4', '1.3 GB', true], ['1440p · MP4', '742 MB', false], ['1080p · MP4', '380 MB', false], ['Audio only · M4A', '9.8 MB', false]] as [q, s, on] (q)}
				<div class="row choice"><span class="radio" class:on></span><span>{q}</span><span class="muted size">{s}</span></div>
			{/each}
			<div class="buttons"><span class="btn">Cancel</span><span class="btn primary">Download</span></div>
		</MiniWindow>
	</section>

	<section class="wrap feature flip">
		<div class="feature-text">
			<p class="kicker">Queues & Scheduler</p>
			<h2>Big Downloads Run While You Sleep</h2>
			<p>Put files in a queue, choose when it starts and stops, and how many download at once. eye-dm can quit or shut the computer down when the queue is done.</p>
			<ul class="ticks">
				<li>Daily schedules, or once at a set time</li>
				<li>A download limit for metered connections</li>
				<li>Sync queues that fetch a file again when it changes</li>
			</ul>
		</div>
		<MiniWindow title="Scheduler">
			<div class="row"><span class="muted">Queue:</span><span class="field">Main Download Queue</span></div>
			<div class="row"><span class="box on"></span>Start download at<span class="field">02:00</span></div>
			<div class="row indent"><span class="radio on"></span>Daily
				{#each ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as d, i (d)}<span class="day" class:on={i < 5}>{d}</span>{/each}
			</div>
			<div class="row"><span class="box on"></span>Stop download at<span class="field">07:00</span></div>
			<div class="row"><span class="box"></span>Quit eye-dm when done</div>
			<div class="row"><span class="box on"></span>Shut down the computer when done</div>
			<div class="buttons"><span class="btn">Stop</span><span class="btn primary">Start Now</span></div>
		</MiniWindow>
	</section>

	<section class="wrap feature">
		<div class="feature-text">
			<p class="kicker">Site Grabber</p>
			<h2>Grab Every File From a Site</h2>
			<p>Point the Site Grabber at a page, say which file types you want and how deep to look. It finds the files and adds them to a queue.</p>
			<ul class="ticks">
				<li>Filters by type, name and size</li>
				<li>Signs in for sites that need it</li>
				<li>Saves projects to run again later</li>
			</ul>
		</div>
		<MiniWindow title="Site Grabber">
			<div class="row"><span class="muted">Start page:</span><span class="field grow">https://example.edu/course/lectures</span></div>
			<div class="list">
				{#each [['lecture-01-intro.pdf', '4.1 MB'], ['lecture-02-sorting.pdf', '6.8 MB'], ['lecture-03-graphs.pdf', '5.2 MB'], ['lab-week-3.zip', '18.4 MB'], ['recording-week-3.mp4', '412 MB']] as [n, s] (n)}
					<div class="row file"><span class="box on"></span><span class="name">{n}</span><span class="muted size">{s}</span></div>
				{/each}
			</div>
			<div class="row"><span class="muted">Found 24 files · 1.2 GB</span><span class="btn primary push">Add 24 to Queue</span></div>
		</MiniWindow>
	</section>

	<section class="stats" aria-label="eye-dm in numbers">
		<dl class="wrap">
			<div><dt>connections per file</dt><dd>32</dd></div>
			<div><dt>browsers supported</dt><dd>6</dd></div>
			<div><dt>native builds</dt><dd>3</dd></div>
			<div><dt>accounts to create</dt><dd>0</dd></div>
		</dl>
	</section>

	<section id="questions" class="wrap faq">
		<div class="faq-head">
			<p class="kicker">Questions</p>
			<h2>Before You Download</h2>
		</div>
		<div class="faq-list">
			{#each FAQ as { q, a } (q)}
				<details>
					<summary>{q}</summary>
					<p>{a}</p>
				</details>
			{/each}
		</div>
	</section>

	<section id="download" class="wrap download">
		<h2>Get eye-dm</h2>
		<p class="muted-text">
			{#if release.version}Version {release.version} · <a href={RELEASES_PAGE}>All releases</a>{:else}<a href={RELEASES_PAGE}>See all releases</a>{/if}
		</p>
		<ul class="builds">
			{#each BUILDS as b (b)}
				<li class:mine={b === build}>
					<a href={release.links[b]}>
						<OsLogo build={b} size={34} />
						<span class="build-name">{LABELS[b].name}</span>
						<span class="build-note">{LABELS[b].note}</span>
						<span class="build-get">{b === 'windows' ? 'Download .exe' : 'Download .dmg'}</span>
						{#if b === build}<span class="badge">For this computer</span>{/if}
					</a>
				</li>
			{/each}
		</ul>
	</section>
</main>

<footer class="footer">
	<div class="wrap foot">
		<a class="brand" href="/" translate="no"><img src="/icon.svg" alt="" width="28" height="28" />eye-dm</a>
		<a href={RELEASES_PAGE}>Releases on GitHub</a>
		<span>© {year} eye-dm</span>
	</div>
</footer>

<style>
	/* Hero */
	.hero { position: relative; color: #fff; padding-bottom: clamp(56px, 8vw, 110px);
		background: radial-gradient(80% 60% at 85% 10%, rgb(59 140 255 / 0.75), transparent 60%), linear-gradient(165deg, #0f2f8f 0%, #1747c9 45%, #2a63e6 100%); }
	.nav { display: flex; align-items: center; gap: 24px; height: 76px; }
	.brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 800; font-size: 20px; color: inherit; text-decoration: none; }
	.brand:hover { color: inherit; }
	.brand img { border-radius: 8px; }
	.links { display: flex; gap: 6px; list-style: none; margin: 0 0 0 auto; padding: 0; }
	.links a, .nav-cta { color: #fff; text-decoration: none; font-weight: 600; font-size: 15px; padding: 8px 12px; border-radius: 10px; transition: background-color 0.15s; }
	.links a:hover { background: rgb(255 255 255 / 0.12); color: #fff; }
	.nav-cta { background: rgb(255 255 255 / 0.16); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.3); }
	.nav-cta:hover { background: rgb(255 255 255 / 0.26); color: #fff; }
	.hero-text { text-align: center; padding-top: clamp(28px, 6vw, 72px); display: flex; flex-direction: column; align-items: center; gap: 18px; }
	.eyebrow { font-weight: 600; font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; color: #cfe0ff; }
	h1 { font-size: clamp(36px, 6vw, 68px); font-weight: 800; max-width: 16ch; }
	.lede { font-size: clamp(17px, 2vw, 20px); max-width: 40rem; color: rgb(255 255 255 / 0.9); }
	.cta { display: flex; flex-direction: column; align-items: center; gap: 12px; margin-top: 8px; }
	.cta-note { font-size: 14px; color: rgb(255 255 255 / 0.85); min-height: 1.6em; }
	.cta-note a { color: #fff; font-weight: 600; text-underline-offset: 3px; }
	.demo-wrap { margin-top: clamp(36px, 6vw, 64px); position: relative; z-index: 1; max-width: 1100px; }
	.wave { position: absolute; left: 0; right: 0; bottom: -1px; width: 100%; height: clamp(50px, 9vw, 120px); }

	/* Highlight cards */
	.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px; margin-top: clamp(32px, 5vw, 56px); }
	.card { padding: 28px 26px; border-radius: var(--radius); background: #fff; box-shadow: 0 12px 40px -18px rgb(15 35 100 / 0.3), 0 0 0 1px var(--line); text-align: center; }
	.card h2 { font-size: 19px; margin: 16px 0 8px; }
	.card p { color: var(--muted); font-size: 15.5px; }
	.chip { width: 52px; height: 52px; border-radius: 50%; display: inline-grid; place-items: center; background: var(--coral-soft); color: var(--coral); }
	.chip svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

	/* Feature rows */
	.feature { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 6vw, 80px); align-items: center; padding-block: clamp(56px, 9vw, 110px) 0; }
	.flip .feature-text { order: 2; }
	.feature-text { display: flex; flex-direction: column; gap: 14px; }
	.kicker { color: var(--coral); font-weight: 700; font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; }
	.feature h2, .faq h2, .download h2 { font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; }
	.feature-text > p { color: var(--muted); }
	.ticks { list-style: none; padding: 0; margin: 4px 0 0; display: grid; gap: 8px; }
	.ticks li { display: flex; gap: 10px; align-items: baseline; }
	.ticks li::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--coral); flex: none; transform: translateY(-2px); }

	/* Mini window contents */
	.thumb { width: 72px; height: 44px; border-radius: 6px; flex: none; background: linear-gradient(135deg, #7dd87d, #2e8b57 60%, #f4c542); }
	.choice { padding: 6px 8px; border-radius: 6px; }
	.choice:nth-child(2) { background: #eaf2ff; }
	.size { margin-left: auto; font-variant-numeric: tabular-nums; }
	.indent { padding-left: 23px; }
	.day { font-size: 11.5px; padding: 1px 6px; border-radius: 5px; border: 1px solid #cfcfd3; }
	.day.on { background: #007aff; border-color: #007aff; color: #fff; }
	.grow { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.list { border: 1px solid #e3e3e6; border-radius: 6px; overflow: hidden; }
	.file { padding: 5px 10px; flex-wrap: nowrap; }
	.file:nth-child(even) { background: #f4f5f5; }
	.name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.push { margin-left: auto; }

	/* Stats band */
	.stats { margin-top: clamp(72px, 10vw, 120px); background: linear-gradient(165deg, #1747c9, #2a63e6); color: #fff; }
	.stats dl { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-block: 0; padding-block: clamp(36px, 5vw, 56px); text-align: center; }
	.stats div { display: flex; flex-direction: column-reverse; }
	.stats dd { margin: 0; font-size: clamp(34px, 5vw, 52px); font-weight: 800; line-height: 1.1; font-variant-numeric: tabular-nums; }
	.stats dt { color: #d6e4ff; font-size: 15px; }

	/* Questions */
	.faq { display: grid; grid-template-columns: 1fr 2fr; gap: clamp(24px, 5vw, 64px); padding-block: clamp(64px, 9vw, 110px) 0; }
	.faq-head { display: flex; flex-direction: column; gap: 10px; }
	.faq-list { display: grid; gap: 12px; }
	details { border-radius: 14px; box-shadow: 0 0 0 1px var(--line); background: #fff; transition: box-shadow 0.15s; }
	details[open] { box-shadow: 0 0 0 1px var(--brand-light), 0 10px 30px -18px rgb(15 35 100 / 0.35); }
	summary { cursor: pointer; list-style: none; padding: 18px 52px 18px 20px; font-weight: 700; position: relative; border-radius: 14px; }
	summary::-webkit-details-marker { display: none; }
	summary::after { content: ''; position: absolute; right: 22px; top: 50%; width: 9px; height: 9px; border: solid var(--brand); border-width: 0 2px 2px 0; transform: translateY(-70%) rotate(45deg); transition: transform 0.2s ease-out; }
	details[open] summary::after { transform: translateY(-30%) rotate(-135deg); }
	summary:hover { color: var(--brand); }
	details p { padding: 0 20px 18px; color: var(--muted); }

	/* Download */
	.download { text-align: center; padding-block: clamp(72px, 10vw, 120px); }
	.muted-text { color: var(--muted); margin-top: 8px; }
	.builds { list-style: none; padding: 0; margin: 32px 0 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 16px; }
	.builds a { position: relative; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 30px 20px 24px; border-radius: var(--radius); text-decoration: none; color: var(--ink);
		box-shadow: 0 0 0 1px var(--line); background: #fff; transition: box-shadow 0.15s, transform 0.15s; }
	.builds a:hover { transform: translateY(-2px); box-shadow: 0 0 0 1px var(--brand-light), 0 16px 36px -18px rgb(15 35 100 / 0.4); color: var(--ink); }
	.mine a { box-shadow: 0 0 0 2px var(--brand), 0 16px 36px -18px rgb(15 35 100 / 0.4); }
	.build-name { font-weight: 700; font-size: 18px; margin-top: 8px; }
	.build-note { color: var(--muted); font-size: 14px; }
	.build-get { margin-top: 12px; color: var(--brand); font-weight: 700; font-size: 15px; }
	.badge { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: var(--brand); color: #fff; font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; }

	.footer { background: #0b1220; color: #cbd5e1; font-size: 14px; }
	.foot { display: flex; align-items: center; gap: 24px; min-height: 76px; flex-wrap: wrap; padding-block: 16px; }
	.foot .brand { color: #fff; font-size: 17px; margin-right: auto; }
	.foot a:not(.brand) { color: #cbd5e1; }
	.foot a:not(.brand):hover { color: #fff; }

	@media (max-width: 860px) {
		.feature, .faq { grid-template-columns: 1fr; }
		.flip .feature-text { order: 0; }
		.stats dl { grid-template-columns: repeat(2, 1fr); row-gap: 32px; }
	}
	@media (max-width: 560px) {
		.links { display: none; }
		.nav-cta { margin-left: auto; }
	}
</style>
