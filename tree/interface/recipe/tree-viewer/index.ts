import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TreeNodeItemNode } from '$stylist/tree/type/object/tree-node-item-node';
export interface RecipeTreeViewer extends ComputeIntersectAll<[]> {
	tree?: TreeNodeItemNode[];
	onSelect?: (detail: { node: TreeNodeItemNode }) => void;
	onSelectCallback?: (key: string | undefined) => void;
	onToggleCallback?: (key: string | undefined) => void;
	onExpand?: (detail: { node: TreeNodeItemNode }) => void;
	onCollapse?: (detail: { node: TreeNodeItemNode }) => void;
	/** @deprecated Reserved legacy option; virtualization is not implemented. */
	itemHeight?: number;
	/** @deprecated Reserved legacy option; virtualization is not implemented. */
	visibleItemCount?: number;
	/** @deprecated Reserved legacy option; virtualization is not implemented. */
	bufferSize?: number;
	class?: string;
}
