<script lang="ts">
	import type { RecipeTreeNodeItem } from '$stylist/tree/interface/recipe/tree-node-item';
	import FlatTree from '$stylist/tree/component/molecule/flat-tree/index.svelte';
	import createTreeNodeItemState from '$stylist/tree/component/molecule/tree-node-item/state.svelte';
	let props: RecipeTreeNodeItem = $props();
	const state = createTreeNodeItemState(() => props);
</script>

<FlatTree
	{...state.rest}
	nodes={state.nodes}
	expandedIds={state.expandedIds}
	class={props.class}
	onSelect={state.select}
	onToggle={state.toggle}
>
	{#snippet node(node)}
		<span class="c-tree-node-item__content">
			<span>{node.label}</span>
			{#if props.secondaryIcon}
				{#if props.faIcon}<span aria-hidden="true">{props.secondaryIcon}</span>
				{:else}<img src={props.secondaryIcon} alt="" width="16" height="16" />{/if}
			{/if}
		</span>
	{/snippet}
</FlatTree>

<style>
	.c-tree-node-item__content {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
</style>
