import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of DataTableShell; searchPlaceholder goes to FilterText. */
export const TABLE_DATA_TABLE_SHELL_MESSAGE = {
	id: 'table/component/organism/data-table-shell',
	role: {
		export: 'action',
		perPage: 'value',
		pageSize: 'aria-label',
		loading: 'status',
		previous: 'action',
		next: 'action',
		columns: 'value',
		showColumns: 'action',
		hideColumns: 'hint'
	},
	text: {
		en: {
			export: 'Export',
			perPage: '{size} / page',
			pageSize: 'Rows per page',
			loading: 'Loading…',
			previous: '‹ Prev',
			next: 'Next ›',
			columns: 'Columns',
			showColumns: 'Show column settings',
			hideColumns: 'Hide column settings'
		},
		ru: {
			export: 'Экспорт',
			perPage: '{size} на странице',
			pageSize: 'Строк на странице',
			loading: 'Загрузка…',
			previous: '‹ Назад',
			next: 'Далее ›',
			columns: 'Столбцы',
			showColumns: 'Показать настройку столбцов',
			hideColumns: 'Скрыть настройку столбцов'
		}
	}
} as const satisfies MessageCatalog;
