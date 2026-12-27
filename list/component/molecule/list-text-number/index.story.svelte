<script lang="ts">
	// Render of index.story.ts: the active id is controlled through onSelect and the list needs a bounded height.
	import ListTextNumber from '$stylist/list/component/molecule/list-text-number/index.svelte';
	import type { RecipeListTextNumber } from '$stylist/list/interface/recipe/list-text-number';

	let args: RecipeListTextNumber = $props();
	// Follows the args and is overwritten by the list selection.
	let activeId = $derived(args.activeId);
</script>

<div class="_c1">
	<ListTextNumber {...args} {activeId} onSelect={(id) => (activeId = id)} />
</div>

<style>
	._c1 {
		height: 20rem;
		overflow: hidden;
	}
</style>
