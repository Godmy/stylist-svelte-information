import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { BehaviorTreeNode } from '$stylist/tree/interface/behavior/tree-node';
import type { SlotTreeNode } from '$stylist/tree/interface/slot/tree-node';
import type { SlotTreeContent } from '$stylist/tree/interface/slot/tree-content';

/** Interchangeable props of TreeComponent and TreeComposite. */
export interface RecipeTreeComponent extends ComputeIntersectAll<
	[BehaviorTreeNode, SlotTreeNode, SlotTreeContent]
> {}
