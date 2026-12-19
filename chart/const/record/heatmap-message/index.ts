import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Heatmap. */
export const CHART_HEATMAP_MESSAGE = {
	id: 'chart/component/organism/heatmap',
	role: {
		description: 'hint',
		cell: 'aria-label',
		legend: 'value'
	},
	text: {
		en: {
			description:
				'This is a heatmap showing data density through color variations in a matrix format.',
			cell: '{row} – {column}: {value}',
			legend: 'Color scale: {scheme}'
		},
		ru: {
			description: 'Тепловая карта показывает плотность данных изменением цвета в матрице.',
			cell: '{row} – {column}: {value}',
			legend: 'Цветовая шкала: {scheme}'
		}
	}
} as const satisfies MessageCatalog;
