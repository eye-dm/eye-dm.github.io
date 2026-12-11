<script lang="ts">
	// A document icon with the file's extension on it, as in the app (icons.js fileIcon).
	let { name, size = 18 }: { name: string; size?: number } = $props();
	const ext = $derived((name.match(/\.([a-z0-9]{1,4})$/i)?.[1] ?? '').toUpperCase());
</script>

<svg class="file-icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
	<path d="M5 2h10l5 5v15H5z" fill="var(--file-bg)" stroke="var(--file-line)" stroke-width="1.2" stroke-linejoin="round" />
	<path d="M15 2v5h5" fill="none" stroke="var(--file-line)" stroke-width="1.2" stroke-linejoin="round" />
	{#if ext}
		<text x="12.5" y="18" text-anchor="middle" font-size={ext.length > 3 ? 4.6 : 5.6} font-weight="700" fill="var(--accent)" font-family="system-ui">{ext}</text>
	{/if}
</svg>
