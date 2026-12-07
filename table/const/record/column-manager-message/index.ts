import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColumnManager; the title and resetLabel props override them. */
export const TABLE_COLUMN_MANAGER_MESSAGE = {
	id: 'table/component/molecule/column-manager',
	role: {
		title: 'title',
		reset: 'action'
	},
	text: {
		en: {
			title: 'Columns',
			reset: 'Reset'
		},
		ru: {
			title: 'Столбцы',
			reset: 'Сбросить'
		}
	}
} as const satisfies MessageCatalog;
