import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default label of OutlierConstellation. */
export const CHART_OUTLIER_CONSTELLATION_MESSAGE = {
	id: 'chart/component/organism/outlier-constellation',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Outlier constellation'
		},
		ru: {
			label: 'Созвездие выбросов'
		}
	}
} as const satisfies MessageCatalog;
