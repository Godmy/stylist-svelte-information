<script lang="ts">
	import type { RecipeTree } from '$stylist/tree/interface/recipe/tree';
	import TreeComposite from '$stylist/tree/component/molecule/tree-composite/index.svelte';
	import createTreeState from '$stylist/tree/function/state/tree/state.svelte';
	let {
		nodes = [],
		selectedId,
		expandedIds,
		onExpandedChange,
		onSelect,
		onToggle,
		node: nodeContent,
		class: className = '',
		...rest
	}: RecipeTree = $props();
	const state = createTreeState(() => ({
		nodes,
		selectedId,
		expandedIds,
		onExpandedChange,
		onSelect,
		onToggle
	}));
</script>

<div
	{...rest}
	class="c-flat-tree {className}"
	role="tree"
	aria-label={rest['aria-label'] ?? 'Tree'}
>
	{#each nodes as node (node.id)}
		<TreeComposite {node} controller={state} content={nodeContent} />
	{/each}
</div>
