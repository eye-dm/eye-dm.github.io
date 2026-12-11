<script lang="ts">
	import '@fontsource-variable/plus-jakarta-sans';
	import '../app.css';
	import Nav from '#lib/Nav.svelte';
	import Footer from '#lib/Footer.svelte';
	let { children } = $props();
</script>

<a class="skip" href="#main">Skip to Content</a>
<Nav />
{@render children()}
<Footer />
