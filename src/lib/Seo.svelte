<script lang="ts">
	// Title, description, canonical address and social preview tags for one page.
	import { page } from '$app/state';
	let { title, description, path }: { title: string; description: string; path: string } = $props();
	const url = $derived(`${page.data.siteUrl ?? ''}${path}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:site_name" content="eye-dm" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta name="twitter:card" content="summary" />
</svelte:head>
