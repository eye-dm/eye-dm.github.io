<script lang="ts">
	import BrandIcon from './BrandIcon.svelte';
	import { GITHUB } from './site';
</script>

<!-- Stays at the top while scrolling, on every page. -->
<header class="nav-bar">
	<nav class="wrap nav" aria-label="Main">
		<a class="brand" href="/" translate="no"><img src="/logo-white.svg" alt="" width="38" height="38" />eye-dm</a>
		<ul class="links">
			<li><a href="/#youtube">YouTube</a></li>
			<li><a href="/#features">Features</a></li>
			<li><a href="/#how">How It Works</a></li>
			<li><a href="/#questions">Questions</a></li>
		</ul>
		<a class="icon-link" href={GITHUB} aria-label="eye-dm on GitHub"><BrandIcon name="github" size={22} /></a>
		<a class="nav-cta" href="/#download">Download</a>
	</nav>
</header>

<style>
	.nav-bar { position: sticky; top: 0; z-index: 50; color: #fff; background: rgb(15 47 143 / 0.88); backdrop-filter: saturate(1.4) blur(12px);
		-webkit-backdrop-filter: saturate(1.4) blur(12px); box-shadow: 0 1px 0 rgb(255 255 255 / 0.1); padding-top: env(safe-area-inset-top); }
	.nav { display: flex; align-items: center; gap: 8px; height: 68px; }
	.brand { display: inline-flex; align-items: center; gap: 8px; font-weight: 800; font-size: 20px; color: inherit; text-decoration: none; margin-right: auto; }
	.brand:hover { color: inherit; }
	.links { display: flex; gap: 2px; list-style: none; margin: 0; padding: 0; }
	.links a, .nav-cta, .icon-link { color: #fff; text-decoration: none; font-weight: 600; font-size: 15px; padding: 8px 12px; border-radius: 10px; transition: background-color 0.15s; }
	.links a:hover, .icon-link:hover { background: rgb(255 255 255 / 0.12); color: #fff; }
	.icon-link { display: grid; place-items: center; padding: 8px; }
	.nav-cta { margin-left: 4px; background: #fff; color: var(--brand-dark); }
	.nav-cta:hover { background: #e8f0ff; color: var(--brand-deep); }
	.nav :focus-visible { outline-color: #fff; }
	@media (max-width: 900px) { .links { display: none; } }
</style>
