import type { Snippet } from 'svelte';
import type { TreeNode } from '$stylist/tree/type/object/tree-node';

export interface SlotTreeContent {
	/** Reused for every descendant by TreeComposite. */
	content?: Snippet<[TreeNode, number, boolean]>;
	/** Arbitrary node content, including interactive elements. */
	children?: Snippet;
	/** Child group composition surface. */
	branches?: Snippet;
}
