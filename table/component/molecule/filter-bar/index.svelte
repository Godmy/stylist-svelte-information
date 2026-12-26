<script lang="ts">
	import type { RecipeFilterBar } from '$stylist/table/interface/recipe/filter-bar';
	import { createFilterBarState } from '$stylist/table/component/molecule/filter-bar/state.svelte';
	import SearchField from '$stylist/search/component/atom/search-field/index.svelte';
	import FilterPills from '$stylist/table/component/molecule/filter-pills/index.svelte';

	let props: RecipeFilterBar = $props();
	const state = createFilterBarState(() => props);
</script>

<div class="c-filter-bar {props.class ?? ''}">
	<SearchField
		value={state.searchValue}
		placeholder={state.searchPlaceholder}
		onValueInput={props.onSearch}
	/>
	{#each state.pillGroups as group, groupIndex (groupIndex)}
		<FilterPills
			columnKey={group.columnKey}
			label={group.label}
			options={group.options}
			active={group.active}
			onToggle={props.onTogglePill}
		/>
	{/each}
</div>

<style>
	.c-filter-bar {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.75rem;
		padding: 0.5rem 0.75rem;
		border-bottom: 1px solid var(--color-border-primary);
		background: var(--color-background-primary);
	}
</style>
