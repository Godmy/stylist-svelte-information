<script lang="ts">
	import TreeComposite from '$stylist/tree/component/molecule/tree-composite/index.svelte';
	import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
	import createTreeStoryState from '$stylist/tree/component/molecule/tree-composite/state.svelte';
	let props: RecipeTreeComponent = $props();
	const state = createTreeStoryState(() => props);
</script>

<button type="button" onclick={state.addSection}>Add section</button>
<p role="status">Selected: {state.controller.selectedId || 'none'}</p>
<div role="tree" aria-label="Documents">
	<TreeComposite {...props} node={state.node} controller={state.controller}>
		{#snippet content(node)}
			<label>{node.label} <input aria-label="Edit {node.label}" value={node.label} /></label>
		{/snippet}
	</TreeComposite>
</div>
