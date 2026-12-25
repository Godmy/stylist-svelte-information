import type { HTMLAttributes } from 'svelte/elements';
import type { SlotTheme } from '$stylist/theme/interface/slot/theme';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotText } from '$stylist/typography/interface/slot/text';
import type { SlotIcon } from '$stylist/svg/interface/slot/icon';
import type { TokenBackground } from '$stylist/design-token/type/alias/background';
import type { BehaviorMetricValue } from '$stylist/indicator/interface/behavior/metric-value';
import type { BehaviorTrendable } from '$stylist/dashboard/interface/behavior/trendable';
export interface RecipeStatCard extends ComputeIntersectAll<
	[
		ComputeIntersectAll<[SlotTheme, SlotText, SlotIcon, BehaviorMetricValue, BehaviorTrendable]>,
		HTMLAttributes<HTMLDivElement>
	]
> {
	variant?: TokenBackground;

	animated?: boolean;
}
