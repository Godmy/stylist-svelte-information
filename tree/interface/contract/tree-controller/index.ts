import type { TreeNode } from '$stylist/tree/type/object/tree-node';

/** Shared identity-based state of one tree. */
export interface ContractTreeController {
	readonly selectedId: string;
	readonly focusedId: string;
	isOpen(node: TreeNode): boolean;
	select(node: TreeNode): void;
	toggle(node: TreeNode, expanded?: boolean): void;
	focus(id: string): void;
}
