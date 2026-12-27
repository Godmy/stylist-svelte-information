import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeTextNumber extends ComputeIntersectAll<
	[
		{
			text: string;
			number?: number;
			title?: string;
			active?: boolean;
			draggable?: boolean;
			onclick?: (event: MouseEvent) => void;
			ondblclick?: (event: MouseEvent) => void;
			ondragstart?: (event: DragEvent) => void;
		}
	]
> {}
