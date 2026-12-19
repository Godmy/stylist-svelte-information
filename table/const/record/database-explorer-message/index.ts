import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

export const DATABASE_EXPLORER_MESSAGE = {
	id: 'table/component/template/database-explorer',
	role: {
		title: 'title',
		loading: 'status',
		empty: 'status',
		loaded: 'status',
		invalidSnapshot: 'status'
	},
	text: {
		en: {
			invalidSnapshot: 'Invalid database snapshot',
			title: 'Database',
			loading: 'Loading database…',
			empty: 'The database has no tables.',
			loaded: 'Loaded {loaded} of {total} rows.'
		},
		ru: {
			invalidSnapshot: 'Некорректный снимок базы данных',
			title: 'База данных',
			loading: 'Загрузка базы данных…',
			empty: 'В базе данных нет таблиц.',
			loaded: 'Загружено {loaded} из {total} записей.'
		}
	}
} as const satisfies MessageCatalog;
