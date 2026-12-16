import type { RecipeDatabaseExplorer } from '$stylist/table/interface/recipe/database-explorer';
import type { DatabaseTable } from '$stylist/table/type/object/database-table';
import { DATABASE_EXAMPLE } from '$stylist/table/const/object/database-example';

export default function createDatabaseExplorerState(getProps: () => RecipeDatabaseExplorer) {
	const props = $derived(getProps());
	let loaded = $state<DatabaseTable[]>();
	let loading = $state(false);
	let error = $state('');
	let selected = $state<string>();
	$effect(() => {
		const src = props.src;
		loaded = undefined;
		error = '';
		loading = false;
		if (!src) return;
		loading = true;
		const controller = new AbortController();
		fetch(src, { signal: controller.signal, headers: { accept: 'application/json' } })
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
					throw new Error('Invalid database snapshot');
				if (!controller.signal.aborted) loaded = body.tables;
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
			return error;
		},
		select(name: string) {
			selected = name;
		}
	};
}
