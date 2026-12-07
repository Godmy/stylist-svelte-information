import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ScatterPlot; the title prop overrides the title. */
export const CHART_SCATTER_PLOT_MESSAGE = {
	id: 'chart/component/organism/scatter-plot',
	role: {
		title: 'title',
		extent: 'content'
	},
	text: {
		en: {
			title: 'Scatter Plot',
			extent: 'X max: {x}, Y max: {y}'
		},
		ru: {
			title: 'Диаграмма рассеяния',
			extent: 'Максимум X: {x}, Y: {y}'
		}
	}
} as const satisfies MessageCatalog;
