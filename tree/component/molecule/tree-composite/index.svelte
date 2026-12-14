<script lang="ts">
	import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
	import TreeComponent from '$stylist/tree/component/molecule/tree-component/index.svelte';
	import Self from '$stylist/tree/component/molecule/tree-composite/index.svelte';
	import createTreeNodeState from '$stylist/tree/function/state/tree-node/state.svelte';
	let props: RecipeTreeComponent = $props();
	const state = createTreeNodeState(() => props);
</script>

<TreeComponent {...props} controller={state.controller}>
	{#snippet branches()}
		{#if props.branches}{@render props.branches()}
		{:else}
			{#each props.node.children ?? [] as child (child.id)}
				<Self
					node={child}
					depth={(props.depth ?? 0) + 1}
					controller={state.controller}
					content={props.content}
				/>
			{/each}
		{/if}
	{/snippet}
</TreeComponent>
