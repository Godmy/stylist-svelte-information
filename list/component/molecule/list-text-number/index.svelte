<script lang="ts">
	import TextNumber from '$stylist/list/component/atom/text-number/index.svelte';
	import TitleNumber from '$stylist/list/component/atom/title-number/index.svelte';
	import type { RecipeListTextNumber } from '$stylist/list/interface/recipe/list-text-number';

	let {
		items = [],
		title,
		groups,
		activeId,
		draggable = false,
		emptyText,
		onSelect,
		onAdd,
		onDragStart,
		class: className = ''
	}: RecipeListTextNumber = $props();
</script>

{#snippet rows(list: typeof items)}
	{#each list as item (item.id)}
		<TextNumber
			text={item.text}
			number={item.number}
			title={item.title}
			active={activeId === item.id}
			{draggable}
			onclick={() => onSelect?.(item.id)}
			ondblclick={() => onAdd?.(item.id)}
			ondragstart={(event) => onDragStart?.(item.id, event)}
		/>
	{/each}
{/snippet}

{#snippet empty()}
	{#if emptyText}
		<p class="empty-state">{emptyText}</p>
	{/if}
{/snippet}

<div class="c-list-text-number {className}" class:grouped={!!groups} class:titled={!!title}>
	{#if groups}
		<div class="list-body">
			{#each groups as group (group.title)}
				<section class="list-group" aria-label={group.title}>
					<TitleNumber title={group.title} number={group.items.length} />
					<div class="group-body">{@render rows(group.items)}</div>
				</section>
			{:else}
				{@render empty()}
			{/each}
		</div>
	{:else}
		{#if title}
			<TitleNumber {title} number={items.length} />
		{/if}
		<div class="list-body">
			{#if items.length === 0}
				{@render empty()}
			{:else}
				{@render rows(items)}
			{/if}
		</div>
	{/if}
</div>

<style>
	.c-list-text-number {
		display: grid;
		grid-template-rows: minmax(0, 1fr);
		min-height: 0;
		background: var(--color-background-primary);
	}

	.c-list-text-number.titled:not(.grouped) {
		grid-template-rows: auto minmax(0, 1fr);
	}

	.list-body {
		display: grid;
		align-content: start;
		gap: 2px;
		overflow: auto;
		padding: 0.35rem 0.35rem 0.35rem 0.1rem;
	}

	.grouped .list-body {
		padding: 0;
		gap: 0;
	}

	.list-group :global(.c-title-number) {
		position: sticky;
		top: 0;
		z-index: 1;
		background: var(--color-background-primary);
	}

	.group-body {
		display: grid;
		gap: 2px;
		padding: 0.35rem 0.35rem 0.35rem 0.1rem;
	}

	.empty-state {
		margin: 0;
		padding: 1rem;
		color: var(--color-text-secondary);
		font-size: 13px;
	}
</style>
