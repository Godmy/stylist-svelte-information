import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of RowExpandable. */
export const TABLE_ROW_EXPANDABLE_MESSAGE = {
	id: 'table/component/molecule/row-expandable',
	role: {
		expand: 'action',
		collapse: 'aria-label'
	},
	text: {
		en: {
			expand: 'Expand row',
			collapse: 'Collapse row'
		},
		ru: {
			expand: 'Развернуть строку',
			collapse: 'Свернуть строку'
		}
	}
} as const satisfies MessageCatalog;
