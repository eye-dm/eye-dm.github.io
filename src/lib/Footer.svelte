<script lang="ts">
	import BrandIcon from './BrandIcon.svelte';
	import { GITHUB, ISSUES } from './site';
	const year = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="wrap cols">
		<div class="about">
			<a class="brand" href="/" translate="no"><img src="/logo-white.svg" alt="" width="34" height="34" />eye-dm</a>
			<p>A download manager for Mac and Windows: faster downloads, resume after any interruption, and YouTube videos in the quality you pick.</p>
			<a class="gh" href={GITHUB}><BrandIcon name="github" size={18} />eye-dm on GitHub</a>
		</div>
		<nav aria-label="Product">
			<h2>Product</h2>
			<ul>
				<li><a href="/#youtube">YouTube Downloader</a></li>
				<li><a href="/#features">Features</a></li>
				<li><a href="/#how">How It Works</a></li>
				<li><a href="/#download">Download</a></li>
			</ul>
		</nav>
		<nav aria-label="Help">
			<h2>Help</h2>
			<ul>
				<li><a href="/#questions">Questions</a></li>
				<li><a href={`${GITHUB}/releases`}>All Releases</a></li>
				<li><a href={ISSUES}>Report a Problem</a></li>
			</ul>
		</nav>
		<nav aria-label="Legal">
			<h2>Legal</h2>
			<ul>
				<li><a href="/privacy">Privacy Policy</a></li>
				<li><a href="/terms">Terms of Service</a></li>
				<li><a href="/sitemap.xml">Sitemap</a></li>
			</ul>
		</nav>
	</div>
	<div class="wrap fine">
		<p>© {year} <span translate="no">eye-dm</span>.</p>
		<p>Apple, Mac and macOS are trademarks of Apple Inc. Windows is a trademark of Microsoft Corporation. YouTube is a trademark of Google LLC. Internet Download Manager is a trademark of Tonec Inc. eye-dm is not affiliated with or endorsed by these companies.</p>
	</div>
</footer>

<style>
	.footer { background: #0b1220; color: #a9b4c6; font-size: 15px; padding-top: clamp(48px, 7vw, 72px); }
	.cols { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 32px; }
	.about { display: flex; flex-direction: column; gap: 14px; max-width: 34ch; }
	.brand { display: inline-flex; align-items: center; gap: 8px; color: #fff; font-weight: 800; font-size: 19px; text-decoration: none; }
	h2 { color: #fff; font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 12px; }
	ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
	a { color: #cbd5e1; text-decoration: none; }
	a:hover { color: #fff; text-decoration: underline; text-underline-offset: 3px; }
	.gh { display: inline-flex; align-items: center; gap: 8px; }
	.fine { border-top: 1px solid rgb(255 255 255 / 0.1); margin-top: 40px; padding-block: 20px 28px; display: grid; gap: 6px; font-size: 13px; color: #8391a7; }
	.footer :focus-visible { outline-color: #fff; }
	@media (max-width: 760px) { .cols { grid-template-columns: 1fr 1fr; } .about { grid-column: 1 / -1; } }
</style>
