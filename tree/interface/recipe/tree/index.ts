import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';
import type { TreeNode } from '$stylist/tree/type/object/tree-node';
import type { HTMLAttributes } from 'svelte/elements';
export interface RecipeTree extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	nodes: TreeNode[];
	selectedId?: string;
	/** Omit for internal expansion; supply to control expansion externally. */
	expandedIds?: readonly string[];
	onExpandedChange?: (ids: string[]) => void;
	onSelect?: (node: TreeNode) => void;
	onToggle?: (node: TreeNode, expanded: boolean) => void;
	/** Custom label renderer: (node, depth, selected). */
	node?: Snippet<[TreeNode, number, boolean]>;
	class?: string;
}
