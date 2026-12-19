import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of BarChart. */
export const CHART_BAR_CHART_MESSAGE = {
	id: 'chart/component/molecule/bar-chart',
	role: {
		description: 'hint',
		item: 'aria-label'
	},
	text: {
		en: {
			description:
				'This is a bar chart showing categorical data with rectangular bars proportional to the values they represent.',
			item: '{name}: {value}'
		},
		ru: {
			description:
				'Столбчатая диаграмма показывает категории прямоугольными столбцами, пропорциональными их значениям.',
			item: '{name}: {value}'
		}
	}
} as const satisfies MessageCatalog;
