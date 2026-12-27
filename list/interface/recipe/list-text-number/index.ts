import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotTextNumber } from '$stylist/list/interface/slot/text-number';
export interface RecipeListTextNumber extends ComputeIntersectAll<
	[
		{
			items?: readonly SlotTextNumber[];
			/** Header of a single list; without it the header is hidden. */
			title?: string;
			/** Several titled sections instead of one list. */
			groups?: readonly { title: string; items: readonly SlotTextNumber[] }[];
			activeId?: string;
			draggable?: boolean;
			/** Shown when there is nothing to list. */
			emptyText?: string;
			onSelect?: (id: string) => void;
			onAdd?: (id: string) => void;
			onDragStart?: (id: string, event: DragEvent) => void;
			class?: string;
		}
	]
> {}
