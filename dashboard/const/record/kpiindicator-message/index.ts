import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Status texts of KPIIndicator. */
export const DASHBOARD_KPIINDICATOR_MESSAGE = {
	id: 'dashboard/component/atom/kpiindicator',
	role: {
		'on-track': 'value',
		'at-risk': 'value',
		'off-track': 'value',
		exceeded: 'value'
	},
	text: {
		en: {
			'on-track': 'On track',
			'at-risk': 'At risk',
			'off-track': 'Off track',
			exceeded: 'Exceeded'
		},
		ru: {
			'on-track': 'По плану',
			'at-risk': 'Под угрозой',
			'off-track': 'Отстаёт',
			exceeded: 'Перевыполнено'
		}
	}
} as const satisfies MessageCatalog;
