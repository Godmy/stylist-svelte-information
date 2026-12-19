import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of LineChart. */
export const CHART_LINE_CHART_MESSAGE = {
	id: 'chart/component/organism/line-chart',
	role: {
		description: 'hint',
		point: 'aria-label'
	},
	text: {
		en: {
			description:
				'This is a line chart showing trends over time with data points connected by lines.',
			point: '{name}: {value}'
		},
		ru: {
			description:
				'Линейный график показывает изменение значений во времени точками, соединёнными линиями.',
			point: '{name}: {value}'
		}
	}
} as const satisfies MessageCatalog;
