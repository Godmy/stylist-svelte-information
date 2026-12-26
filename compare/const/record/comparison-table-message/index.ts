import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ComparisonTable; featureColumnLabel overrides the feature column. */
export const COMPARE_COMPARISON_TABLE_MESSAGE = {
	id: 'compare/component/molecule/comparison-table',
	role: {
		feature: 'label',
		yes: 'aria-label',
		no: 'aria-label'
	},
	text: {
		en: {
			feature: 'Features',
			yes: 'Included',
			no: 'Not included'
		},
		ru: {
			feature: 'Возможности',
			yes: 'Есть',
			no: 'Нет'
		}
	}
} as const satisfies MessageCatalog;
