import { TABLE_TABLE_LIST_PANEL_MESSAGE } from '$stylist/table/const/record/table-list-panel-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
import type { RecipeTableListPanel } from '$stylist/table/interface/recipe/table-list-panel';
import { groupBy } from '$stylist/theme/function/collection/group-by';
export function createTableListPanelState(getProps: () => RecipeTableListPanel) {
	const props = $derived(getProps());
	const t = useMessage(TABLE_TABLE_LIST_PANEL_MESSAGE);
	let searchQuery = $state('');
	let menuOpen = $state(false);
	let root = $state<HTMLElement>();
	const choosable = $derived((props.databases?.length ?? 0) > 1 && !!props.onDatabaseSelect);
	const database = $derived(props.databases?.find((item) => item.id === props.databaseId));
	function chooseDatabase(id: string) {
		menuOpen = false;
		if (id !== props.databaseId) props.onDatabaseSelect?.(id);
	}
	// Closes the database list on a click outside the panel header.
	function closeOutside(event: MouseEvent) {
		if (menuOpen && root && !root.contains(event.target as Node)) menuOpen = false;
	}
	function closeWithKeyboard(event: KeyboardEvent) {
		if (menuOpen && event.key === 'Escape') {
			menuOpen = false;
			root?.querySelector<HTMLElement>('.c-table-list-panel__icon')?.focus();
		}
	}
	const filteredItems = $derived.by(() => {
		const query = searchQuery.trim().toLowerCase();
		return query
			? props.items.filter((item) => item.name.toLowerCase().includes(query))
			: props.items;
	});
	const sections = $derived.by(() => {
		if (!props.groups) return [{ label: '', items: filteredItems }];
		const groupOf = props.groups;
		const groups = groupBy(
			filteredItems,
			(item) => groupOf[item.name] ?? t('ungrouped'),
			Object.values(groupOf)
		);
		return [...groups]
			.filter(([, items]) => items.length > 0)
			.map(([label, items]) => ({ label, items }));
	});
	function openWithKeyboard(event: KeyboardEvent, name: string) {
		if (event.key === 'Enter' && event.altKey) {
			event.preventDefault();
			props.onOpen?.(name);
		}
	}
	return {
		t,
		get sections() {
			return sections;
		},
		get filteredItems() {
			return filteredItems;
		},
		get searchQuery() {
			return searchQuery;
		},
		set searchQuery(value: string) {
			searchQuery = value;
		},
		get choosable() {
			return choosable;
		},
		get database() {
			return database;
		},
		get menuOpen() {
			return menuOpen;
		},
		get root() {
			return root;
		},
		set root(value: HTMLElement | undefined) {
			root = value;
		},
		toggleMenu() {
			menuOpen = !menuOpen;
		},
		chooseDatabase,
		closeOutside,
		closeWithKeyboard,
		openWithKeyboard
	};
}
export default createTableListPanelState;
