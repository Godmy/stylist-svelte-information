<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { RecipeCellPill } from '$stylist/table/interface/recipe/cell-pill';
	import Badge from '$stylist/typography/component/atom/badge/index.svelte';
	import { createCellPillState } from '$stylist/table/component/atom/cell-pill/state.svelte';

	let props: RecipeCellPill & HTMLAttributes<HTMLTableCellElement> = $props();
	const state = createCellPillState(() => props);
</script>

<td class="c-cell-pill {props.class ?? ''}">
	{#if state.value}
		<Badge label={state.value} variant={state.variant} size="sm" />
	{/if}
</td>

<style>
	.c-cell-pill {
		padding: 0.3rem 0.75rem;
		border-bottom: 1px solid var(--color-border-primary);
	}
</style>
