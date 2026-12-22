import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const TREE_CONCEPTION_MESSAGE = {
	id: 'tree/component/page/conception',
	role: {
		title: 'title',
		count: 'hint',
		tabs: 'aria-label',
		settings: 'aria-label',
		ids: 'label',
		definitions: 'label',
		properties: 'label',
		text: 'label',
		loading: 'status',
		unavailable: 'status',
		invalidResponse: 'status',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Concepts',
			count: {
				one: '{count} table to view',
				other: '{count} tables to view'
			},
			tabs: 'Tables',
			settings: 'Table settings',
			ids: 'Ids',
			definitions: 'Definitions',
			properties: 'Properties',
			text: 'As text',
			loading: 'Loading tables…',
			unavailable: 'Tables from {src} are unavailable ({error}); showing the given ones.',
			invalidResponse: 'No tables in the answer',
			empty: 'No tables to show.'
		},
		ru: {
			title: 'Концепты',
			count: {
				one: '{count} таблица для просмотра',
				few: '{count} таблицы для просмотра',
				many: '{count} таблиц для просмотра',
				other: '{count} таблицы для просмотра'
			},
			tabs: 'Таблицы',
			settings: 'Настройки таблицы',
			ids: 'Идентификаторы',
			definitions: 'Определения',
			properties: 'Свойства',
			text: 'Текстом',
			loading: 'Загрузка таблиц…',
			unavailable: 'Таблицы из {src} недоступны ({error}); показаны переданные.',
			invalidResponse: 'В ответе нет таблиц',
			empty: 'Нет таблиц для показа.'
		}
	}
} as const satisfies MessageCatalog;
