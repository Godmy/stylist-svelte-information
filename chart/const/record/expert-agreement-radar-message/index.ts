import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default label of ExpertAgreementRadar. */
export const CHART_EXPERT_AGREEMENT_RADAR_MESSAGE = {
	id: 'chart/component/organism/expert-agreement-radar',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Expert agreement radar'
		},
		ru: {
			label: 'Радар согласия экспертов'
		}
	}
} as const satisfies MessageCatalog;
