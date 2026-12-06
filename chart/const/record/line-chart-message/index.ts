import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of LineChart. */
export const CHART_LINE_CHART_MESSAGE = {
	id: 'chart/component/organism/line-chart',
	role: {
		point: 'aria-label'
	},
	text: {
		en: {
			point: '{name}: {value}'
		},
		ru: {
			point: '{name}: {value}'
		}
	}
} as const satisfies MessageCatalog;
