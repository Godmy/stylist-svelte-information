import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of BarChart. */
export const CHART_BAR_CHART_MESSAGE = {
	id: 'chart/component/molecule/bar-chart',
	role: {
		item: 'aria-label'
	},
	text: {
		en: {
			item: '{name}: {value}'
		},
		ru: {
			item: '{name}: {value}'
		}
	}
} as const satisfies MessageCatalog;
