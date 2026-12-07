import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default title of AnalyticsChart; the title prop overrides it. */
export const CHART_ANALYTICS_CHART_MESSAGE = {
	id: 'chart/component/organism/analytics-chart',
	role: {
		title: 'title'
	},
	text: {
		en: {
			title: 'Analytics Chart'
		},
		ru: {
			title: 'Аналитика'
		}
	}
} as const satisfies MessageCatalog;
