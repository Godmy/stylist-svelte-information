import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeVideoScene extends ComputeIntersectAll<
	[
		{
			src: string;
			poster?: string;
			label?: string;
			active?: boolean;
		}
	]
> {}
