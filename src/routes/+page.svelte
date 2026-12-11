<script lang="ts">
	import { onMount } from 'svelte';
	import Demo from '#lib/demo/Demo.svelte';
	import BrandIcon from '#lib/BrandIcon.svelte';
	import DownloadButton from '#lib/DownloadButton.svelte';
	import MiniWindow from '#lib/MiniWindow.svelte';
	import OsLogo from '#lib/OsLogo.svelte';
	import Seo from '#lib/Seo.svelte';
	import YoutubeIllustration from '#lib/YoutubeIllustration.svelte';
	import { BUILDS, LABELS, type Build } from '#lib/platform.ts';
	import { RELEASES_PAGE } from '#lib/release.ts';
	import { GITHUB } from '#lib/site.ts';
	import { start, visitor } from '#lib/visitor.svelte.ts';

	let { data } = $props();
	onMount(() => {
		start(data.release);
	});

	const release = $derived(visitor.release ?? data.release);
	const build = $derived<Build | null>(visitor.platform && visitor.platform !== 'other' ? visitor.platform : null);
	// A Mac whose chip we couldn't read: offer the other Mac build right under the button.
	const otherMac = $derived<Build | null>(visitor.sure ? null : build === 'mac-arm' ? 'mac-intel' : build === 'mac-intel' ? 'mac-arm' : null);

	const TITLE = 'eye-dm: Free Download Manager for Mac & Windows, with YouTube';
	const DESCRIPTION =
		'A free download manager like IDM, for Mac and Windows: faster downloads over up to 32 connections, resume after any interruption, YouTube videos in up to 4K. No account, no ads.';

	const VERSUS = [
		{ label: 'Price', idm: 'Paid, after a 30-day trial', us: 'Free' },
		{ label: 'Open source', idm: 'No', us: 'Built on yt-dlp & FFmpeg' },
		{ label: 'Runs on', idm: 'Windows', us: 'Mac and Windows' }
	];

	const WHY = [
		{
			title: 'Resume Anytime',
			text: 'Lost Wi-Fi or a restart? It continues where it stopped. Link expired? Paste a new one and keep going.',
			icon: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>'
		},
		{
			title: 'Takes Over From Your Browser',
			text: 'Download as usual in Chrome, Edge, Brave, Vivaldi, Chromium or Firefox. Logins and cookies come along.',
			icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
		},
	];

	const FAQ = [
		{
			q: 'How is eye-dm different from Internet Download Manager (IDM)?',
			a: 'eye-dm works the way IDM users expect: several connections per file, resume, browser takeover, categories, queues, a scheduler and a site grabber. Unlike IDM, it’s free, built on open-source tools, and runs natively on Mac (Apple silicon and Intel) as well as Windows.'
		},
		{
			q: 'How do I download a YouTube video with eye-dm?',
			a: 'Open the video on YouTube and click the Download Video button the eye-dm extension adds, or copy the video’s address and choose Add URL in eye-dm. Pick a quality, and eye-dm saves the video with its sound as one MP4 file, or the sound alone as M4A.'
		},
		{
			q: 'Does eye-dm really make downloads faster?',
			a: 'When the server allows several connections, yes: eye-dm downloads parts of the file at the same time, which often multiplies the speed on fast lines. Some servers limit each visitor to one connection; those download at the same speed as your browser, but you still get resume, queues and scheduling.'
		},
		{
			q: 'What happens if a download stops halfway?',
			a: 'Nothing is lost. eye-dm keeps the parts it already has and continues where it stopped, after lost Wi-Fi, sleep, a restart or a crash. If the link has expired, use Refresh Download Address to give it a new one.'
		},
		{
			q: 'Which Mac download do I need?',
			a: 'Open the Apple menu › About This Mac. If it says “Chip: Apple M…”, choose Apple silicon. If it says “Processor: … Intel”, choose Intel. This page picks one for you when your browser shares it.'
		},
		{
			q: 'My Mac or Windows warns me when I open eye-dm. Is that expected?',
			a: 'Yes, for now: eye-dm isn’t signed with an Apple or Microsoft certificate yet. On a Mac, right-click the app and choose Open the first time. On Windows, choose More info › Run anyway if SmartScreen appears.'
		},
		{
			q: 'Which browsers does eye-dm work with?',
			a: 'Chrome, Edge, Brave, Vivaldi, Chromium and Firefox. The extension comes with eye-dm, and its Browsers window shows how to turn it on in each browser you use.'
		},
		{
			q: 'Does eye-dm collect my data?',
			a: 'No. There is no account and no analytics. eye-dm connects only to the servers you download from and to GitHub, to check for updates. The privacy policy explains the details.'
		},
		{
			q: 'How does eye-dm stay up to date?',
			a: 'It checks for a new version when it starts and every few hours, then asks before installing. Its video downloader updates itself every day, so YouTube downloads keep working when the site changes.'
		},
		{
			q: 'Can I stop eye-dm from using all my bandwidth?',
			a: 'Yes. Set a speed limit from the status bar, set a download limit for metered connections in Options, or schedule big queues for the night.'
		}
	];

	const jsonLd = (o: object) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</` + 'script>';
	const structured = $derived(
		jsonLd({
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'SoftwareApplication',
					name: 'eye-dm',
					applicationCategory: 'UtilitiesApplication',
					operatingSystem: 'macOS, Windows',
					description: DESCRIPTION,
					url: `${data.siteUrl}/`,
					downloadUrl: RELEASES_PAGE,
					...(release.version ? { softwareVersion: release.version } : {}),
					image: `${data.siteUrl}/icon.svg`
				},
				{
					'@type': 'FAQPage',
					mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
				}
			]
		})
	);
</script>

<Seo title={TITLE} description={DESCRIPTION} path="/" />
<svelte:head>{@html structured}</svelte:head>

<header class="hero">
	<div class="wrap hero-text">
		<p class="eyebrow">Download manager for Mac and Windows</p>
		<h1>The Fast, Reliable Download Manager for Mac and Windows</h1>
		<p class="lede">
			The power of Internet Download Manager, native on Mac as well as Windows. Built on open-source tools, with no account, no ads and no tracking.
		</p>		<div class="cta">
			<DownloadButton {build} {release} tone="light" />
			<p class="cta-note">
				{#if otherMac}
					Not sure? <a href={release.links[otherMac]}>Get the {LABELS[otherMac].short} version</a>
				{:else}
					<a href="#download">Other platforms</a>
				{/if}
			</p>
		</div>
		<a class="yt-pill" href="#youtube"><BrandIcon name="youtube" size={16} />Works with YouTube</a>
	</div>

	<div class="wrap demo-wrap">
		<Demo />
	</div>
	<svg class="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 64c180 40 360 56 560 36S960 20 1140 34s240 30 300 40v46H0z" fill="#fff" /></svg>
</header>

<main id="main">
	<section id="youtube" class="wrap youtube" aria-labelledby="youtube-title">
		<div class="feature">
			<div class="feature-text">
				<p class="kicker yt"><BrandIcon name="youtube" size={18} />YouTube downloader</p>
				<h2 id="youtube-title">Download YouTube Videos in Up to 4K</h2>
				<p>
					Open a video on YouTube and click <strong>Download Video</strong>, or paste its link into eye-dm. Choose the quality, from 4K down to audio only, and eye-dm saves the picture and sound together as a single MP4 file, ready to play anywhere.
				</p>
				<ul class="ticks">
					<li>Every quality the video offers, 4K and 60&nbsp;fps included</li>
					<li>Audio only, saved as M4A for music, podcasts and lectures</li>
					<li>Pause and resume long videos like any other download</li>
					<li>Keeps working when YouTube changes: the video engine updates itself every day</li>
					<li>Also works with many other video sites, such as Vimeo and Dailymotion</li>
				</ul>
				<p class="small">Save only videos you own or have permission to download, and respect each site’s terms.</p>
			</div>
			<YoutubeIllustration />
		</div>
	</section>

	<section id="different" class="wrap versus" aria-labelledby="different-title">
		<div class="versus-text">
			<p class="kicker">eye-dm vs. IDM</p>
			<h2 id="different-title">Like IDM.<br /><span class="free">But free.</span></h2>
			<p>Everything you liked about Internet Download Manager, without the licence key, and on your Mac too.</p>
		</div>
		<table class="versus-table">
			<caption class="visually-hidden">Internet Download Manager compared with eye-dm</caption>
			<thead>
				<tr><td></td><th scope="col" class="idm"><span class="long">Internet Download Manager</span><abbr class="short" title="Internet Download Manager">IDM</abbr></th><th scope="col" class="us"><span class="us-head"><img src="/logo-white.svg" alt="" width="30" height="30" />eye-dm</span></th></tr>
			</thead>
			<tbody>
				{#each VERSUS as v (v.label)}
					<tr><th scope="row">{v.label}</th><td class="idm">{v.idm}</td><td class="us"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3.2L15 7" /></svg>{v.us}</td></tr>
				{/each}
			</tbody>
		</table>
	</section>

	<section id="features" class="wrap why" aria-labelledby="why-title">
		<div class="section-head">
			<p class="kicker">Why eye-dm</p>
			<h2 id="why-title">Why Use a Download Manager?</h2>
			<p>Your browser loses big downloads when something goes wrong. eye-dm doesn’t.</p>
		</div>
		<div class="cards">
			{#each WHY as w (w.title)}
				<article class="card">
					<span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true">{@html w.icon}</svg></span>
					<h3>{w.title}</h3>
					<p>{w.text}</p>
				</article>
			{/each}
		</div>
	</section>

	<section id="how" class="wrap how" aria-labelledby="how-title">
		<div class="section-head">
			<p class="kicker">How it works</p>
			<h2 id="how-title">Set Up in a Minute</h2>
		</div>
		<ol class="steps">
			<li><h3>Install eye-dm</h3><p>Download the version for your computer: Mac with Apple silicon, Intel Mac or Windows. It finds and installs its own updates from then on.</p></li>
			<li><h3>Connect Your Browser</h3><p>eye-dm comes with its browser extension. The Browsers window walks you through turning it on in Chrome, Edge, Brave, Vivaldi, Chromium or Firefox.</p></li>
			<li><h3>Download as Usual</h3><p>Click a link or a video’s Download Video button. eye-dm takes over, downloads at full speed and tells you when the file is ready.</p></li>
		</ol>
	</section>

	<section class="wrap feature flip" aria-labelledby="queues-title">
		<div class="feature-text">
			<p class="kicker">Queues and Scheduler</p>
			<h2 id="queues-title">Let Big Downloads Run While You Sleep</h2>
			<p>Line files up in a queue, choose when it starts and stops and how many files download at once. When the queue is done, eye-dm can quit or shut the computer down.</p>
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

	<section class="wrap feature" aria-labelledby="grabber-title">
		<div class="feature-text">
			<p class="kicker">Site Grabber</p>
			<h2 id="grabber-title">Grab Every File From a Website</h2>
			<p>Point the Site Grabber at a page, choose the file types you want and how deep to look. It finds every matching file, from course slides to photo galleries, and adds them to a queue.</p>
			<ul class="ticks">
				<li>Filters by file type, name and size</li>
				<li>Signs in to sites that need a login</li>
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

	<section id="questions" class="wrap faq" aria-labelledby="faq-title">
		<div class="faq-head">
			<p class="kicker">Questions</p>
			<h2 id="faq-title">Frequently Asked Questions</h2>
			<p>Something else? <a href={`${GITHUB}/issues`}>Ask on GitHub</a>.</p>
		</div>
		<div class="faq-list">
			{#each FAQ as { q, a } (q)}
				<details>
					<summary><h3>{q}</h3></summary>
					<p>{a}</p>
				</details>
			{/each}
		</div>
	</section>

	<section id="download" class="wrap download" aria-labelledby="download-title">
		<h2 id="download-title">Download eye-dm for Mac and Windows</h2>
		<p class="muted-text">
			{#if release.version}Version {release.version} · <a href={RELEASES_PAGE}>Release notes and older versions</a>{:else}<a href={RELEASES_PAGE}>See all releases</a>{/if}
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

<style>
	/* Hero: pulled up under the sticky nav, which shares its top colour. */
	.hero { position: relative; color: #fff; padding-bottom: clamp(56px, 8vw, 110px); margin-top: -68px; padding-top: 68px;
		background: radial-gradient(80% 60% at 85% 10%, rgb(59 140 255 / 0.75), transparent 60%), linear-gradient(165deg, #0f2f8f 0%, #1747c9 45%, #2a63e6 100%); }
	.hero-text { text-align: center; padding-top: clamp(36px, 7vw, 84px); display: flex; flex-direction: column; align-items: center; gap: 18px; }
	.eyebrow { font-weight: 600; font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; color: #cfe0ff; }
	h1 { font-size: clamp(34px, 5.6vw, 64px); font-weight: 800; max-width: 18ch; }
	.lede { font-size: clamp(17px, 2vw, 20px); max-width: 42rem; color: rgb(255 255 255 / 0.9); }
	.cta { display: flex; flex-direction: column; align-items: center; gap: 12px; margin-top: 8px; }
	.cta-note { font-size: 14px; color: rgb(255 255 255 / 0.85); min-height: 1.6em; }
	.cta-note a { color: #fff; font-weight: 600; text-underline-offset: 3px; }
	.yt-pill { display: inline-flex; align-items: center; gap: 10px; padding: 8px 16px 8px 12px; border-radius: 999px; background: rgb(255 255 255 / 0.12); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.25);
		color: #fff; font-weight: 600; font-size: 15px; text-decoration: none; transition: background-color 0.15s; }
	.yt-pill:hover { background: rgb(255 255 255 / 0.2); color: #fff; }
	.demo-wrap { margin-top: clamp(36px, 6vw, 64px); position: relative; z-index: 1; max-width: 1100px; }
	.wave { position: absolute; left: 0; right: 0; bottom: -1px; width: 100%; height: clamp(50px, 9vw, 120px); }

	/* Shared section parts */
	.kicker { display: inline-flex; align-items: center; gap: 8px; color: var(--coral); font-weight: 700; font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; }
	.kicker.yt { color: #cc0000; }
	h2 { font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; }
	h3 { font-size: 19px; }
	.section-head { display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; max-width: 46rem; margin-inline: auto; }
	.section-head p:last-child:not(.kicker) { color: var(--muted); }
	.ticks { list-style: none; padding: 0; margin: 4px 0 0; display: grid; gap: 8px; }
	.ticks li { display: flex; gap: 10px; align-items: baseline; }
	.ticks li::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--coral); flex: none; transform: translateY(-2px); }
	.small { font-size: 14px; color: var(--muted); }

	/* Feature rows */
	.feature { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 6vw, 80px); align-items: center; padding-block: clamp(56px, 9vw, 110px) 0; }
	.youtube .feature { padding-top: clamp(40px, 6vw, 72px); }
	.flip .feature-text { order: 2; }
	.feature-text { display: flex; flex-direction: column; gap: 14px; align-items: flex-start; }
	.feature-text > p:not(.kicker):not(.small) { color: var(--muted); }

	/* eye-dm vs. IDM: a spec sheet, eye-dm's column raised */
	.versus { display: grid; grid-template-columns: 5fr 7fr; gap: clamp(28px, 5vw, 72px); align-items: center; padding-top: clamp(80px, 11vw, 140px); }
	.versus-text { display: flex; flex-direction: column; gap: 16px; align-items: flex-start; }
	.versus-text h2 { font-size: clamp(40px, 6vw, 72px); line-height: 1; letter-spacing: -0.035em; }
	.free { color: var(--brand); position: relative; white-space: nowrap; }
	.free::after { content: ''; position: absolute; left: 0; right: 0.3em; bottom: -0.06em; height: 0.14em; border-radius: 99px; background: var(--coral); transform: rotate(-1.5deg); transform-origin: left; }
	.versus-text > p:last-child { color: var(--muted); font-size: 18px; max-width: 30ch; margin-top: 10px; }
	.versus-table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: clamp(15px, 1.7vw, 18px); }
	.versus-table th, .versus-table td { padding: 20px 18px; text-align: left; vertical-align: middle; }
	.versus-table tbody th { font-size: 12.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); border-top: 1px dashed var(--line); white-space: nowrap; }
	.versus-table thead th { font-size: 15px; font-weight: 700; }
	.versus-table .idm { color: #64748b; border-top: 1px dashed var(--line); }
	.versus-table thead .idm { border-top: 0; color: var(--muted); }
	.versus-table .us { background: var(--brand); color: #fff; font-weight: 700; }
	.versus-table thead .us { border-radius: 18px 18px 0 0; font-size: 17px; padding-top: 22px; }
	.us-head { display: inline-flex; align-items: center; gap: 10px; white-space: nowrap; }
	.us-head img { margin: -2px 0 -2px -4px; }
	.short { display: none; text-decoration: none; }
	.versus-table tbody .us { border-top: 1px solid rgb(255 255 255 / 0.16); }
	.versus-table tbody tr:last-child .us { border-radius: 0 0 18px 18px; padding-bottom: 24px; }
	.versus-table .us svg { width: 20px; height: 20px; margin-right: 10px; vertical-align: -4px; fill: none; stroke: #9be7b0; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
	.versus-table tbody .us { box-shadow: 0 24px 40px -28px rgb(15 35 100 / 0.8); }

	/* Why cards */
	.why { padding-top: clamp(72px, 10vw, 120px); }
	.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 20px; margin: 40px auto 0; max-width: 820px; }
	.card { padding: 28px 24px; border-radius: var(--radius); background: #fff; box-shadow: 0 12px 40px -18px rgb(15 35 100 / 0.3), 0 0 0 1px var(--line); }
	.card h3 { margin: 16px 0 8px; }
	.card p { color: var(--muted); font-size: 15.5px; }
	.chip { width: 52px; height: 52px; border-radius: 50%; display: inline-grid; place-items: center; background: var(--coral-soft); color: var(--coral); }
	.chip svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

	/* How it works */
	.how { padding-top: clamp(72px, 10vw, 120px); }
	.steps { list-style: none; counter-reset: step; padding: 0; margin: 40px 0 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 20px; }
	.steps li { counter-increment: step; position: relative; padding: 28px 24px 26px; border-radius: var(--radius); background: var(--soft); }
	.steps li::before { content: counter(step); display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--brand); color: #fff; font-weight: 800; margin-bottom: 14px; }
	.steps p { color: var(--muted); margin-top: 6px; font-size: 15.5px; }

	/* Mini window contents */
	.size { margin-left: auto; font-variant-numeric: tabular-nums; white-space: nowrap; }
	.indent { padding-left: 23px; }
	.day { font-size: 11.5px; padding: 1px 6px; border-radius: 5px; border: 1px solid #cfcfd3; }
	.day.on { background: #007aff; border-color: #007aff; color: #fff; }
	.grow { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.list { border: 1px solid #e3e3e6; border-radius: 6px; overflow: hidden; }
	.file { padding: 5px 10px; flex-wrap: nowrap; }
	.file:nth-child(even) { background: #f4f5f5; }
	.name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.push { margin-left: auto; }

	/* Questions */
	.faq { display: grid; grid-template-columns: 1fr 2fr; gap: clamp(24px, 5vw, 64px); padding-block: clamp(80px, 10vw, 120px) 0; }
	.faq-head { display: flex; flex-direction: column; gap: 10px; }
	.faq-head p:last-child { color: var(--muted); }
	.faq-list { display: grid; gap: 12px; }
	details { border-radius: 14px; box-shadow: 0 0 0 1px var(--line); background: #fff; transition: box-shadow 0.15s; }
	details[open] { box-shadow: 0 0 0 1px var(--brand-light), 0 10px 30px -18px rgb(15 35 100 / 0.35); }
	summary { cursor: pointer; list-style: none; padding: 18px 52px 18px 20px; position: relative; border-radius: 14px; }
	summary h3 { font-size: 17px; line-height: 1.4; display: inline; }
	summary::-webkit-details-marker { display: none; }
	summary::after { content: ''; position: absolute; right: 22px; top: 50%; width: 9px; height: 9px; border: solid var(--brand); border-width: 0 2px 2px 0; transform: translateY(-70%) rotate(45deg); transition: transform 0.2s ease-out; }
	details[open] summary::after { transform: translateY(-30%) rotate(-135deg); }
	summary:hover { color: var(--brand); }
	details p { padding: 0 20px 18px; color: var(--muted); }

	/* Download */
	.download { text-align: center; padding-block: clamp(80px, 10vw, 120px); }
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

	@media (max-width: 600px) {
		.versus-table th, .versus-table td { padding: 14px 10px; }
		.versus-table tbody th { font-size: 11px; letter-spacing: 0.05em; white-space: normal; }
		.long { display: none; }
		.short { display: inline; }
		.versus-table .us svg { display: none; }
	}
	@media (max-width: 860px) {
		.feature, .faq, .versus { grid-template-columns: 1fr; }
		.flip .feature-text { order: 0; }
	}
</style>
