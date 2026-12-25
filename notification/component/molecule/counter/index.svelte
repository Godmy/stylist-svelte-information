<script lang="ts">
	import Badge from '$stylist/typography/component/atom/badge/index.svelte';
	import type { RecipeCounter } from '$stylist/notification/interface/recipe/counter';

	let {
		count = 0,
		max = 99,
		showZero = true,
		variant = 'primary',
		size = 'md',
		class: className,
		...rest
	}: RecipeCounter = $props();
</script>

{#if showZero || count > 0}
	<Badge
		{...rest}
		class={className ? `counter ${className}` : 'counter'}
		{variant}
		{size}
		numeric
		label={count > max ? `${max}+` : String(count)}
	/>
{/if}
