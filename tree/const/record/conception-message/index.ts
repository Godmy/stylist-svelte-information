import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const TREE_CONCEPTION_MESSAGE = {
	id: 'tree/component/page/conception',
	role: {
		title: 'title',
		toolbar: 'aria-label',
		source: 'label',
		page: 'status',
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
			title: 'Conception',
			toolbar: 'Conception toolbar',
			source: 'Table',
			page: '{page} of {total}',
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
			title: 'Концепция',
			toolbar: 'Панель концепции',
			source: 'Таблица',
			page: '{page} из {total}',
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
