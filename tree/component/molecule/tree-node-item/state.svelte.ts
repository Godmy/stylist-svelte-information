import type { RecipeTreeNodeItem } from '$stylist/tree/interface/recipe/tree-node-item';
import type { TreeNode } from '$stylist/tree/type/object/tree-node';
import { normalizeTreeViewerNode } from '$stylist/tree/function/script/normalize-tree-viewer-node';
import { resolveTreeViewerNode } from '$stylist/tree/function/resolve/tree-viewer-node';

/** Compatibility adapter; rendering and selection are owned by the shared tree. */
export function createTreeNodeItemState(getProps: () => RecipeTreeNodeItem) {
	const props = $derived(getProps());
	let revision = $state(0);
	return {
		get rest() {
			const {
				node: _node,
				expandedNodes: _expandedNodes,
				class: _class,
				faIcon: _faIcon,
				secondaryIcon: _secondaryIcon,
				onSelectCallback: _onSelectCallback,
				onNodeSelect: _onNodeSelect,
				onNodeToggle: _onNodeToggle,
				...attrs
			} = props;
			return attrs;
		},
		get nodes() {
			return [normalizeTreeViewerNode(props.node, 0)];
		},
		get expandedIds() {
			void revision;
			return props.expandedNodes ? [...props.expandedNodes] : undefined;
		},
		select(node: TreeNode) {
			const original = resolveTreeViewerNode([props.node], node.id);
			if (!original) return;
			if (original.key) props.onSelectCallback?.(original.key);
			props.onNodeSelect?.(original);
		},
		toggle(node: TreeNode, expanded: boolean) {
			const original = resolveTreeViewerNode([props.node], node.id);
			if (!original) return;
			if (original.key && props.expandedNodes) {
				if (expanded) props.expandedNodes.add(original.key);
				else props.expandedNodes.delete(original.key);
				revision += 1;
			}
			props.onNodeToggle?.(original);
		}
	};
}

export default createTreeNodeItemState;
