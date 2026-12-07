import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of LegendBandDiagram; the component levels are content, overridden by labels. */
export const CHART_LEGEND_BAND_DIAGRAM_MESSAGE = {
	id: 'chart/component/organism/legend-band-diagram',
	role: {
		label: 'aria-label',
		chart: 'aria-label',
		selected: 'aria-label',
		composition: 'aria-label',
		atom: 'value',
		molecule: 'value',
		organism: 'value',
		template: 'value',
		page: 'value'
	},
	text: {
		en: {
			label: 'Legend band diagram',
			chart: 'Band diagram',
			selected: 'Selected domain',
			composition: 'Selected component composition',
			atom: 'Atom',
			molecule: 'Molecule',
			organism: 'Organism',
			template: 'Template',
			page: 'Page'
		},
		ru: {
			label: 'Ленточная диаграмма',
			chart: 'Ленточная диаграмма',
			selected: 'Выбранный домен',
			composition: 'Состав выбранного домена',
			atom: 'Атом',
			molecule: 'Молекула',
			organism: 'Организм',
			template: 'Шаблон',
			page: 'Страница'
		}
	}
} as const satisfies MessageCatalog;
