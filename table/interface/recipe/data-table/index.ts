import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotDataTable } from '$stylist/table/interface/slot/data-table';
export interface RecipeDataTable<T extends Record<string, unknown>> extends ComputeIntersectAll<
	[SlotDataTable<T>]
> {}
