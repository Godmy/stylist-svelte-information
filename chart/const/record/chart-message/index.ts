import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Chart: the fallback name of an unnamed series. */
export const CHART_CHART_MESSAGE = {
	id: 'chart/component/organism/chart',
	role: {
		series: 'value'
	},
	text: {
		en: {
			series: 'Series {index}'
		},
		ru: {
			series: 'Ряд {index}'
		}
	}
} as const satisfies MessageCatalog;
