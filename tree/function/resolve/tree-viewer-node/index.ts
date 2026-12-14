import type { TreeNodeItemNode } from '$stylist/tree/type/object/tree-node-item-node';

/** Resolve the original payload with the same path identity used by the adapter. */
export function resolveTreeViewerNode(
	nodes: TreeNodeItemNode[],
	id: string,
	parentPath = ''
): TreeNodeItemNode | undefined {
	for (const [index, node] of nodes.entries()) {
		if (String(node.key ?? `@tree/${parentPath}${index}`) === id) return node;
		const found = resolveTreeViewerNode(node.child ?? [], id, `${parentPath}${index}/`);
		if (found) return found;
	}
}
