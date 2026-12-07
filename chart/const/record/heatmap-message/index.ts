import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Heatmap. */
export const CHART_HEATMAP_MESSAGE = {
	id: 'chart/component/organism/heatmap',
	role: {
		cell: 'aria-label',
		legend: 'value'
	},
	text: {
		en: {
			cell: '{row} – {column}: {value}',
			legend: 'Color scale: {scheme}'
		},
		ru: {
			cell: '{row} – {column}: {value}',
			legend: 'Цветовая шкала: {scheme}'
		}
	}
} as const satisfies MessageCatalog;
