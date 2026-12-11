<script lang="ts">
	import { paths } from './icons';
	let { name, size = 18 }: { name: string; size?: number } = $props();
</script>

<svg class="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
	{@html paths[name] ?? paths.file}
</svg>
