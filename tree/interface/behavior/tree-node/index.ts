import type { ContractTreeController } from '$stylist/tree/interface/contract/tree-controller';
import type { TreeNode } from '$stylist/tree/type/object/tree-node';

export interface BehaviorTreeNode {
	controller?: ContractTreeController;
	selectedId?: string;
	onSelect?: (node: TreeNode) => void;
	onToggle?: (node: TreeNode, expanded: boolean) => void;
}
