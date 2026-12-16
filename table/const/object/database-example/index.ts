import type { DatabaseTable } from '$stylist/table/type/object/database-table';

/** Offline example for composing the template without a database server. */
export const DATABASE_EXAMPLE: DatabaseTable[] = [
	{
		name: 'concept',
		rowCount: 2,
		hasSoftDelete: true,
		schema: [
			{ key: 'id', header: 'id', cell: 'text' },
			{ key: 'name', header: 'name', cell: 'text' },
			{ key: 'parent_id', header: 'parent_id', cell: 'text' },
			{ key: 'deleted_at', header: 'deleted_at', cell: 'text' }
		],
		rows: [
			{ id: 'interface', name: 'Interface', parent_id: null, deleted_at: null },
			{ id: 'component', name: 'Component', parent_id: 'interface', deleted_at: null }
		]
	},
	{
		name: 'locale',
		rowCount: 2,
		hasSoftDelete: false,
		schema: [
			{ key: 'code', header: 'code', cell: 'text' },
			{ key: 'name', header: 'name', cell: 'text' }
		],
		rows: [
			{ code: 'en', name: 'English' },
			{ code: 'ru', name: 'Русский' }
		]
	}
];
