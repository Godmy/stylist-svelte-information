import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MetricBar. */
export const CHART_METRIC_BAR_MESSAGE = {
	id: 'chart/component/atom/metric-bar',
	role: {
		row: 'aria-label',
		value: 'aria-label'
	},
	text: {
		en: {
			row: 'Metric row: {text}',
			value: '{text}: {percent}'
		},
		ru: {
			row: 'Показатель: {text}',
			value: '{text}: {percent}'
		}
	}
} as const satisfies MessageCatalog;
