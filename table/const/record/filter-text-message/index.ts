import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of FilterText; the placeholder prop overrides them. */
export const TABLE_FILTER_TEXT_MESSAGE = {
	id: 'table/component/molecule/filter-text',
	role: {
		placeholder: 'placeholder'
	},
	text: {
		en: {
			placeholder: 'Search...'
		},
		ru: {
			placeholder: 'Поиск…'
		}
	}
} as const satisfies MessageCatalog;
