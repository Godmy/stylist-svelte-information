import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of RiskImpactMap; the axis names are content, overridden by labels. */
export const CHART_RISK_IMPACT_MAP_MESSAGE = {
	id: 'chart/component/organism/risk-impact-map',
	role: {
		label: 'aria-label',
		probability: 'value',
		impact: 'value'
	},
	text: {
		en: {
			label: 'Risk impact map',
			probability: 'Probability',
			impact: 'Impact'
		},
		ru: {
			label: 'Карта рисков',
			probability: 'Вероятность',
			impact: 'Влияние'
		}
	}
} as const satisfies MessageCatalog;
