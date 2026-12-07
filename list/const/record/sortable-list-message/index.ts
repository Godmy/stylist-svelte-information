import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SortableList. */
export const LIST_SORTABLE_LIST_MESSAGE = {
	id: 'list/component/organism/sortable-list',
	role: {
		actions: 'aria-label'
	},
	text: {
		en: {
			actions: 'Actions for {title}'
		},
		ru: {
			actions: 'Действия: {title}'
		}
	}
} as const satisfies MessageCatalog;
