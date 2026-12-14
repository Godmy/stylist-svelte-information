import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
import createTreeState from '$stylist/tree/function/state/tree/state.svelte';

/** Demonstration state; the controller stays mounted when a leaf acquires children. */
export function createTreeStoryState(getProps: () => RecipeTreeComponent) {
	const props = $derived(getProps());
	let added = $state(false);
	const node = $derived(
		added
			? {
					...props.node,
					children: [
						...(props.node.children ?? []),
						{ id: `${props.node.id}/new-section`, label: 'New section' }
					]
				}
			: props.node
	);
	const controller = createTreeState(() => ({ nodes: [node] }));
	return {
		get node() {
			return node;
		},
		controller,
		addSection() {
			added = true;
		}
	};
}

export default createTreeStoryState;
