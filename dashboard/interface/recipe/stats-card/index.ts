import type { HTMLAttributes } from 'svelte/elements';
import type { SlotTheme } from '$stylist/theme/interface/slot/theme';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotText } from '$stylist/typography/interface/slot/text';
import type { Snippet } from 'svelte';
import type { TOKEN_TREND } from '$stylist/dashboard/const/array/trend';
export interface RecipeStatsCard extends ComputeIntersectAll<
	[ComputeIntersectAll<[SlotTheme, SlotText]>, HTMLAttributes<HTMLDivElement>]
> {
	value: string;

	trend?: (typeof TOKEN_TREND)[number];

	trendValue?: string;

	icon?: Snippet;
}
