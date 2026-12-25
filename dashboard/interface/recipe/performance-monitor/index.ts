import type { HTMLAttributes } from 'svelte/elements';
import type { SlotTheme } from '$stylist/theme/interface/slot/theme';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotText } from '$stylist/typography/interface/slot/text';
import type { PerformanceMonitorStatus } from '$stylist/dashboard/type/alias/performance-monitor-status';
import type { BehaviorMetricValue } from '$stylist/indicator/interface/behavior/metric-value';
export interface RecipePerformanceMonitor extends ComputeIntersectAll<
	[ComputeIntersectAll<[SlotTheme, SlotText, BehaviorMetricValue]>, HTMLAttributes<HTMLDivElement>]
> {
	status?: PerformanceMonitorStatus;
}
