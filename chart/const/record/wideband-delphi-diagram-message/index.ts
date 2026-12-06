import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of WidebandDelphiDiagram; legend texts are content, overridden by labels. */
export const CHART_WIDEBAND_DELPHI_DIAGRAM_MESSAGE = {
	id: 'chart/component/organism/wideband-delphi-diagram',
	role: {
		label: 'aria-label',
		chart: 'aria-label',
		indicators: 'aria-label',
		wideband: 'value',
		core: 'value',
		consensus: 'value',
		market: 'action',
		procurement: 'value'
	},
	text: {
		en: {
			label: 'Wideband Delphi diagram',
			chart: 'Wideband Delphi procurement forecast',
			indicators: 'Forecast indicators',
			wideband: 'Delphi wideband',
			core: 'Expert core range',
			consensus: 'Consensus',
			market: 'Market signal',
			procurement: 'Procurement target'
		},
		ru: {
			label: 'Диаграмма широкополосного Дельфи',
			chart: 'Прогноз закупок методом широкополосного Дельфи',
			indicators: 'Показатели прогноза',
			wideband: 'Коридор Дельфи',
			core: 'Основной диапазон экспертов',
			consensus: 'Консенсус',
			market: 'Рыночный сигнал',
			procurement: 'Целевая закупка'
		}
	}
} as const satisfies MessageCatalog;
