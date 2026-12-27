import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeTitleNumber extends ComputeIntersectAll<
	[
		{
			title: string;
			number?: number;
		}
	]
> {}
