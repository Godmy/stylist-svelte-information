import type { TreeNode } from '$stylist/tree/type/object/tree-node';
import type { TreeNodeItemNode } from '$stylist/tree/type/object/tree-node-item-node';

export function normalizeTreeViewerNode(
	node: TreeNodeItemNode,
	index: number,
	parentPath = ''
): TreeNode {
	return {
		id: String(node.key ?? `@tree/${parentPath}${index}`),
		label: String(node.desc ?? node.key ?? `Node ${index + 1}`),
		disabled: node.disabled === true,
		expanded: node.expanded === true,
		children: node.child?.map((child, childIndex) =>
			normalizeTreeViewerNode(child, childIndex, `${parentPath}${index}/`)
		)
	};
}
