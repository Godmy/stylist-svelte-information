import type { TreeNode } from '$stylist/tree/type/object/tree-node';

/**
 * The tree as plain text, one node id per line at every depth, drawn with box-drawing guides:
 *
 * ```
 * software
 * ├─ stylist-svelte
 * └─ vibe-manager
 * ```
 */
export function treeText(nodes: readonly TreeNode[]): string {
	const lines: string[] = [];
	const walk = (list: readonly TreeNode[], prefix: string, root: boolean) =>
		list.forEach((node, index) => {
			const last = index === list.length - 1;
			lines.push(root ? node.id : `${prefix}${last ? '└─ ' : '├─ '}${node.id}`);
			walk(node.children ?? [], root ? '' : `${prefix}${last ? '   ' : '│  '}`, false);
		});
	walk(nodes, '', true);
	return lines.join('\n');
}
