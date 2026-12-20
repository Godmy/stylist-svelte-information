<script lang="ts">
	// Render of index.story.ts: preserves the example's snippets, callbacks or coordinated state.
	let args: RecipeLegendItem & {
		label?: string;
		type?: string | number;
		count?: number;
		variant?: string | number;
		active?: boolean;
		interactive?: boolean;
	} = $props();
	import type { RecipeLegendItem } from '$stylist/chart/interface/recipe/legend-item';

	import LegendItem from '$stylist/chart/component/molecule/legend-item/index.svelte';

	let clickCount = $state(0);

	const values = $derived({
		count: 5,
		variant: 'primary',
		active: true,
		interactive: true,
		...args
	});
</script>

{#snippet preview()}
	<div class="_c1">
		<LegendItem
			{...values}
			label={values.label}
			type={values.type}
			count={values.count}
			variant={values.variant}
			active={values.active}
			onClick={values.interactive ? () => (clickCount += 1) : undefined}
		/>
		<p class="_c2">Click count: {clickCount}</p>
	</div>
{/snippet}
{@render preview()}

<style>
	._c1 {
		border-radius: 0.75rem;
		background-color: var(--color-background-secondary);
		padding: 1.5rem;
	}
	._c1 > * + * {
		margin-top: 0.75rem;
	}
	._c2 {
		font-size: 0.875rem;
		line-height: 1.25rem;
		color: var(--color-text-secondary);
	}
</style>
