import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
import createTreeState from '$stylist/tree/function/state/tree/state.svelte';
import { isTreeInteraction } from '$stylist/tree/function/check/tree-interaction';
import { handleTreeKeydown } from '$stylist/tree/function/script/tree-keydown';
import { TREE_TREE_COMPONENT_MESSAGE } from '$stylist/tree/const/record/tree-component-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';

export function createTreeNodeState(getProps: () => RecipeTreeComponent) {
	const props = $derived(getProps());
	const message = useMessage(TREE_TREE_COMPONENT_MESSAGE);
	const local = createTreeState(() => ({
		nodes: [props.node],
		selectedId: props.selectedId,
		onSelect: props.onSelect,
		onToggle: props.onToggle
	}));
	const controller = $derived(props.controller ?? local);
	return {
		get toggleLabel() {
			return controller.isOpen(props.node) ? message('collapse') : message('expand');
		},
		get controller() {
			return controller;
		},
		get selected() {
			return controller.selectedId === props.node.id;
		},
		get expanded() {
			return controller.isOpen(props.node);
		},
		click(event: MouseEvent) {
			if (isTreeInteraction(event) || props.node.disabled) return;
			controller.select(props.node);
			(event.currentTarget as HTMLElement).closest<HTMLElement>('[role="treeitem"]')?.focus();
		},
		keydown(event: KeyboardEvent) {
			handleTreeKeydown(event, props.node, controller);
		},
		focus(event: FocusEvent) {
			if (event.target === event.currentTarget) controller.focus(props.node.id);
		},
		toggle(event: MouseEvent) {
			event.stopPropagation();
			controller.toggle(props.node);
		}
	};
}

export default createTreeNodeState;
