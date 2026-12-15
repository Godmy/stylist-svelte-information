import type { RecipeTree } from '$stylist/tree/interface/recipe/tree';
import type { TreeNode } from '$stylist/tree/type/object/tree-node';
import type { ContractTreeController } from '$stylist/tree/interface/contract/tree-controller';
import createTreeExpansionState from '$stylist/tree/function/state/tree-expansion/state.svelte';

export function createTreeState(getProps: () => RecipeTree): ContractTreeController {
	const props = $derived(getProps());
	let selected = $state('');
	let focused = $state('');
	const expansion = createTreeExpansionState();
	function isOpen(node: TreeNode): boolean {
		return props.expandedIds !== undefined
			? props.expandedIds.includes(node.id)
			: expansion.isOpen(node);
	}
	function select(node: TreeNode): void {
		if (node.disabled) return;
		selected = node.id;
		props.onSelect?.(node);
	}
	function toggle(node: TreeNode, open = !isOpen(node)): void {
		if (node.disabled || !node.children?.length) return;
		expansion.toggle(node.id, open);
		props.onToggle?.(node, open);
		if (props.onExpandedChange) {
			const ids: string[] = [];
			const visit = (nodes: TreeNode[]) => {
				for (const item of nodes) {
					if (item.id === node.id ? open : isOpen(item)) ids.push(item.id);
					visit(item.children ?? []);
				}
			};
			visit(props.nodes);
			props.onExpandedChange(ids);
		}
	}
	const visible = $derived.by(() => {
		const nodes: TreeNode[] = [];
		const visit = (items: TreeNode[]) => {
			for (const item of items) {
				if (!item.disabled) nodes.push(item);
				if (isOpen(item)) visit(item.children ?? []);
			}
		};
		visit(props.nodes);
		return nodes;
	});
	return {
		get selectedId() {
			return props.selectedId ?? selected;
		},
		get focusedId() {
			return visible.find((node) => node.id === focused)?.id ?? visible[0]?.id ?? '';
		},
		isOpen,
		select,
		toggle,
		focus(id: string) {
			focused = id;
		}
	};
}

export default createTreeState;
