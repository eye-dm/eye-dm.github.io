<script lang="ts">
	// Layout for the legal pages: a plain, readable column.
	import type { Snippet } from 'svelte';
	import Seo from './Seo.svelte';
	import { UPDATED } from './site';
	let { title, description, path, children }: { title: string; description: string; path: string; children: Snippet } = $props();
	const updated = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(UPDATED));
</script>

<Seo title="{title} · eye-dm" {description} {path} />

<header class="legal-hero">
	<div class="wrap narrow">
		<h1>{title}</h1>
		<p>Last updated <time datetime={UPDATED}>{updated}</time></p>
	</div>
</header>
<main id="main" class="wrap narrow prose">
	{@render children()}
</main>

<style>
	.legal-hero { color: #fff; margin-top: -68px; padding: calc(68px + clamp(40px, 7vw, 72px)) 0 clamp(36px, 6vw, 56px);
		background: linear-gradient(165deg, #0f2f8f 0%, #1747c9 60%, #2a63e6 100%); }
	.legal-hero h1 { font-size: clamp(32px, 5vw, 48px); font-weight: 800; }
	.legal-hero p { color: #cfe0ff; margin-top: 8px; }
	.narrow { max-width: 760px; }
	.prose { padding-block: clamp(40px, 6vw, 64px) clamp(64px, 9vw, 96px); }
	.prose :global(h2) { font-size: 24px; margin: 40px 0 12px; }
	.prose :global(h2:first-child) { margin-top: 0; }
	.prose :global(p), .prose :global(li) { color: #334155; }
	.prose :global(p + p) { margin-top: 12px; }
	.prose :global(ul) { padding-left: 22px; margin: 12px 0; display: grid; gap: 8px; }
	.prose :global(strong) { color: var(--ink); }
</style>
