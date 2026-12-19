import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of TableListPanel. */
export const TABLE_TABLE_LIST_PANEL_MESSAGE = {
	id: 'table/component/organism/table-list-panel',
	role: {
		title: 'title',
		ungrouped: 'value',
		tables: 'status',
		rows: 'status',
		search: 'placeholder',
		empty: 'empty',
		softDelete: 'value',
		database: 'label'
	},
	text: {
		en: {
			title: 'Database Tables',
			ungrouped: 'Other',
			tables: {
				one: '{count} table',
				other: '{count} tables'
			},
			rows: {
				one: '{count} row',
				other: '{count} rows'
			},
			search: 'Search tables...',
			empty: 'No tables found',
			softDelete: 'Soft Delete',
			database: 'Choose a database'
		},
		ru: {
			title: 'Таблицы базы данных',
			ungrouped: 'Другие',
			tables: {
				one: '{count} таблица',
				few: '{count} таблицы',
				many: '{count} таблиц',
				other: '{count} таблицы'
			},
			rows: {
				one: '{count} строка',
				few: '{count} строки',
				many: '{count} строк',
				other: '{count} строки'
			},
			search: 'Поиск таблиц…',
			empty: 'Таблицы не найдены',
			softDelete: 'Мягкое удаление',
			database: 'Выбрать базу данных'
		}
	}
} as const satisfies MessageCatalog;
