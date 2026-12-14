import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeMediaThumbnail extends ComputeIntersectAll<
	[
		{
			src: string;
			alt?: string;
			onRemove?: () => void;
			class?: string;
		}
	]
> {}
