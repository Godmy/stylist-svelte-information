import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default label of ExpertSpreadMatrix. */
export const CHART_EXPERT_SPREAD_MATRIX_MESSAGE = {
	id: 'chart/component/organism/expert-spread-matrix',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Expert spread matrix'
		},
		ru: {
			label: 'Матрица разброса экспертов'
		}
	}
} as const satisfies MessageCatalog;
