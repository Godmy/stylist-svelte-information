import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of LegendBarDiagram. */
export const CHART_LEGEND_BAR_DIAGRAM_MESSAGE = {
	id: 'chart/component/organism/legend-bar-diagram',
	role: {
		label: 'aria-label',
		chart: 'aria-label',
		selected: 'aria-label'
	},
	text: {
		en: {
			label: 'Legend bar diagram',
			chart: 'Bar diagram',
			selected: 'Selected domain'
		},
		ru: {
			label: 'Столбчатая диаграмма',
			chart: 'Столбчатая диаграмма',
			selected: 'Выбранный домен'
		}
	}
} as const satisfies MessageCatalog;
