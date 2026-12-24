import type { RecipeDatabaseExplorer } from '$stylist/table/interface/recipe/database-explorer';
import type { DatabaseTable } from '$stylist/table/type/object/database-table';
import { DATABASE_EXAMPLE } from '$stylist/table/const/object/database-example';
import { DATABASE_EXPLORER_MESSAGE } from '$stylist/table/const/record/database-explorer-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';

export default function createDatabaseExplorerState(getProps: () => RecipeDatabaseExplorer) {
	const t = useMessage(DATABASE_EXPLORER_MESSAGE);
	const props = $derived(getProps());
	let loaded = $state<DatabaseTable[]>();
	let loading = $state(false);
	let error = $state('');
	let selected = $state<string>();
	let databases = $state<{ id: string; title: string }[]>([]);
	let databaseId = $state<string>();
	// The database the user picked; until then the endpoint's default.
	let chosen = $state<string>();
	$effect(() => {
		const src = props.src;
		const database = chosen;
		loaded = undefined;
		error = '';
		loading = false;
		if (!src) return;
		loading = true;
		const controller = new AbortController();
		let url = src;
		if (database) {
			const [path, query] = src.split('#')[0].split(/\?(.*)/s);
			const params = new URLSearchParams(query);
			params.set('database', database);
			url = `${path}?${params}`;
		}
		fetch(url, { signal: controller.signal, headers: { accept: 'application/json' } })
			.then(async (response) => {
				if (!response.ok) throw new Error(`${response.status} ${response.statusText}`.trim());
				const body = await response.json();
				if (
					!Array.isArray(body.tables) ||
					body.tables.some(
						(table: DatabaseTable) =>
							!table ||
							typeof table.name !== 'string' ||
							!Array.isArray(table.schema) ||
							!Array.isArray(table.rows)
					)
				)
					throw new Error('database-invalid-snapshot');
				if (controller.signal.aborted) return;
				loaded = body.tables;
				databases = Array.isArray(body.databases)
					? body.databases.filter(
							(item: { id?: unknown; title?: unknown }) =>
								typeof item?.id === 'string' && typeof item.title === 'string'
						)
					: [];
				databaseId = typeof body.databaseId === 'string' ? body.databaseId : database;
			})
			.catch((reason: unknown) => {
				if (!controller.signal.aborted)
					error = reason instanceof Error ? reason.message : String(reason);
			})
			.finally(() => {
				if (!controller.signal.aborted) loading = false;
			});
		return () => controller.abort();
	});
	// A connected page never presents example rows as live database data.
	const tables = $derived(props.src ? (loaded ?? []) : (props.tables ?? DATABASE_EXAMPLE));
	const current = $derived(
		tables.find((table) => table.name === (selected ?? props.initialTable)) ?? tables[0]
	);
	const items = $derived(
		tables.map(({ name, rowCount, hasSoftDelete }) => ({ name, rowCount, hasSoftDelete }))
	);
	return {
		get current() {
			return current;
		},
		get items() {
			return items;
		},
		get loading() {
			return loading;
		},
		get error() {
			return error === 'database-invalid-snapshot' ? t('invalidSnapshot') : error;
		},
		get databases() {
			return databases;
		},
		get databaseId() {
			return databaseId;
		},
		selectDatabase(id: string) {
			selected = undefined;
			chosen = id;
		},
		select(name: string) {
			selected = name;
		}
	};
}
