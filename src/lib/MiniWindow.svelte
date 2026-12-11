<script lang="ts">
	// A still eye-dm window (app styles) to illustrate a feature. Decorative: the text beside it says the same.
	import type { Snippet } from 'svelte';
	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<div class="mini" aria-hidden="true">
	<div class="titlebar"><span class="lights"><i></i><i></i><i></i></span>{title}</div>
	<div class="content">{@render children()}</div>
</div>

<style>
	.mini {
		--bg: #fff; --fg: #1d1d1f; --secondary: #6e6e73; --line: #e3e3e6; --stripe: #f4f5f5; --accent: #007aff; --button-line: #cfcfd3;
		font: 13px/1.4 -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', system-ui, sans-serif; letter-spacing: 0;
		color: var(--fg); background: var(--bg); border-radius: 12px; overflow: hidden; width: 100%; max-width: 460px; margin-inline: auto;
		box-shadow: 0 30px 60px -24px rgb(15 35 100 / 0.45), 0 0 0 1px rgb(15 23 42 / 0.08); user-select: none;
	}
	.titlebar { position: relative; height: 34px; display: flex; align-items: center; justify-content: center; font-weight: 600; color: var(--secondary); border-bottom: 1px solid var(--line); background: #f6f6f7; }
	.lights { position: absolute; left: 12px; display: flex; gap: 7px; }
	.lights i { width: 11px; height: 11px; border-radius: 50%; background: #ff5f57; }
	.lights i:nth-child(2) { background: #febc2e; }
	.lights i:nth-child(3) { background: #28c840; }
	.content { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 10px; }

	/* Controls, drawn like the app's. */
	.content :global(.row) { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
	.content :global(.box), .content :global(.radio) { width: 15px; height: 15px; flex: none; border: 1px solid var(--button-line); border-radius: 4px; display: grid; place-items: center; background: #fff; }
	.content :global(.radio) { border-radius: 50%; }
	.content :global(.on) { background: var(--accent); border-color: var(--accent); }
	.content :global(.box.on)::after { content: ''; width: 8px; height: 4px; border: solid #fff; border-width: 0 0 2px 2px; transform: translateY(-1px) rotate(-45deg); }
	.content :global(.radio.on)::after { content: ''; width: 5px; height: 5px; border-radius: 50%; background: #fff; }
	.content :global(.field) { border: 1px solid var(--button-line); border-radius: 6px; padding: 2px 8px; font-variant-numeric: tabular-nums; }
	.content :global(.muted) { color: var(--secondary); }
	.content :global(.buttons) { display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px; }
	.content :global(.btn) { border: 1px solid var(--button-line); border-radius: 6px; padding: 3px 14px; min-width: 80px; text-align: center; }
	.content :global(.btn.primary) { background: var(--accent); border-color: var(--accent); color: #fff; }
</style>
