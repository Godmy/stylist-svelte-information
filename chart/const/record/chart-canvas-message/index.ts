import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default label of ChartCanvas; the title prop overrides it. */
export const CHART_CHART_CANVAS_MESSAGE = {
	id: 'chart/component/molecule/chart-canvas',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Chart canvas'
		},
		ru: {
			label: 'Область диаграммы'
		}
	}
} as const satisfies MessageCatalog;
