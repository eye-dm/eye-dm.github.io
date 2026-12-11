<script lang="ts">
	import OsLogo from './OsLogo.svelte';
	import { LABELS, type Build } from './platform';
	import { RELEASES_PAGE, type Release } from './release';

	let { build, release, tone = 'solid' }: { build: Build | null; release: Release | null; tone?: 'solid' | 'light' } = $props();
	const href = $derived(build ? (release?.links[build] ?? RELEASES_PAGE) : '#download');
	const kind = $derived(build === 'windows' ? 'Windows' : 'Mac');
</script>

<!-- Before the computer is known (or on a phone) this jumps to the list of every build. -->
<a class="dl {tone}" {href}>
	{#if build}<OsLogo {build} size={22} />{:else}<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>{/if}
	<span class="text">
		<span class="main">{build ? `Download for ${kind}` : 'Download eye-dm'}</span>
		<span class="sub">{build ? LABELS[build].short : 'Mac & Windows'}{release?.version ? ` · v${release.version}` : ''}</span>
	</span>
</a>

<style>
	.dl { display: inline-flex; align-items: center; gap: 12px; min-height: 56px; min-width: 248px; padding: 8px 22px 8px 18px; border-radius: 14px; text-decoration: none;
		font-weight: 600; touch-action: manipulation; transition: transform 0.15s ease-out, box-shadow 0.15s ease-out, background-color 0.15s; }
	.solid { background: var(--brand); color: #fff; box-shadow: 0 8px 20px -8px rgb(23 71 201 / 0.7); }
	.solid:hover { background: var(--brand-dark); }
	.light { background: #fff; color: var(--brand-dark); box-shadow: 0 10px 28px -10px rgb(8 20 70 / 0.6); }
	.light:hover { background: #eef4ff; }
	.dl:hover { transform: translateY(-1px); }
	.dl:active { transform: translateY(0) scale(0.98); }
	.text { display: flex; flex-direction: column; line-height: 1.2; text-align: left; }
	.main { font-size: 16px; }
	.sub { font-size: 12.5px; font-weight: 500; opacity: 0.8; font-variant-numeric: tabular-nums; }
</style>
