import type { TreeNode } from '$stylist/tree/type/object/tree-node';

export interface SlotTreeNode {
	node: TreeNode;
	depth?: number;
	class?: string;
}
