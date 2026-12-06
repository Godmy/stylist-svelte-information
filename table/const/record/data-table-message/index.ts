import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of DataTable; the emptyText prop overrides the empty state. */
export const TABLE_DATA_TABLE_MESSAGE = {
	id: 'table/component/organism/data-table',
	role: {
		empty: 'empty'
	},
	text: {
		en: {
			empty: 'No data to display.'
		},
		ru: {
			empty: 'Нет данных для отображения.'
		}
	}
} as const satisfies MessageCatalog;
