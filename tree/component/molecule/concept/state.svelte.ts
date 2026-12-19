import type { RecipeConcept } from '$stylist/tree/interface/recipe/concept';
import type { TreeNode } from '$stylist/tree/type/object/tree-node';
import type { ConceptRecord } from '$stylist/tree/type/object/concept-record';
import type { ConceptText } from '$stylist/tree/type/record/concept-text';
import createTreeState from '$stylist/tree/function/state/tree/state.svelte';
import { treeText } from '$stylist/tree/function/script/tree-text';
import { useLocale } from '$stylist/localization/function/hook/use-locale';
import { useMessage } from '$stylist/localization/function/hook/use-message';
import { TREE_CONCEPT_MESSAGE } from '$stylist/tree/const/record/concept-message';

/** Builds the concept tree from `parentId` and resolves the language columns for display. */
export function createConceptState(getProps: () => RecipeConcept) {
	const context = useLocale();
	const t = useMessage(TREE_CONCEPT_MESSAGE);
	const props = $derived(getProps());
	const order = $derived([
		...new Set(
			[props.locale ?? context.locale, ...(props.fallbackLocales ?? []), 'en'].filter(
				Boolean
			) as string[]
		)
	]);
	let loaded = $state<ConceptRecord[] | undefined>();
	let loading = $state(false);
	let error = $state('');
	const sourceUrl = $derived(props.src);
	$effect(() => {
		const src = sourceUrl;
		loaded = undefined;
		error = '';
		if (!src) return;
		const controller = new AbortController();
		loading = true;
		fetch(src, { signal: controller.signal, headers: { accept: 'application/json' } })
			.then(async (response) => {
				if (!response.ok) throw new Error(`${response.status} ${response.statusText}`.trim());
				const body = (await response.json()) as { concepts?: unknown };
				if (!Array.isArray(body.concepts)) throw new Error('concepts-invalid-response');
				loaded = body.concepts as ConceptRecord[];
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
	const concepts = $derived(loaded ?? props.concepts);
	const records = $derived(
		new Map(
			(concepts ?? []).filter((record) => !record.deletedAt).map((record) => [record.id, record])
		)
	);

	function text(value: ConceptText | undefined): { text: string; locale: string } | undefined {
		if (!value) return undefined;
		for (const locale of order) {
			const found = value[locale]?.trim();
			if (found) return { text: found, locale };
		}
		for (const [locale, found] of Object.entries(value))
			if (found?.trim()) return { text: found.trim(), locale };
		return undefined;
	}

	const nodes = $derived.by((): TreeNode[] => {
		if (!concepts) return props.nodes ?? [];
		const children = new Map<string | null, ConceptRecord[]>();
		for (const record of records.values()) {
			const parent = record.parentId && records.has(record.parentId) ? record.parentId : null;
			children.set(parent, [...(children.get(parent) ?? []), record]);
		}
		const label = (record: ConceptRecord) => text(record.name)?.text ?? record.id;
		// Roots and the ancestors of the selected concept start expanded.
		const open = new Set<string>();
		for (
			let id = props.selectedId ? records.get(props.selectedId)?.parentId : undefined;
			id && records.has(id) && !open.has(id);
			id = records.get(id)?.parentId
		)
			open.add(id);
		// Siblings follow their prev/next list; unlinked ones come after it, by name.
		const ordered = (siblings: ConceptRecord[]): ConceptRecord[] => {
			const byName = [...siblings].sort((a, b) => label(a).localeCompare(label(b), order[0]));
			const byId = new Map(byName.map((record) => [record.id, record]));
			const linked = (record: ConceptRecord) =>
				(!!record.prev && byId.has(record.prev)) || (!!record.next && byId.has(record.next));
			const result: ConceptRecord[] = [];
			const placed = new Set<string>();
			const heads = byName.filter(
				(record) => linked(record) && !(record.prev && byId.has(record.prev))
			);
			for (const head of heads) {
				let record: ConceptRecord | undefined = head;
				while (record && !placed.has(record.id)) {
					result.push(record);
					placed.add(record.id);
					record = record.next ? byId.get(record.next) : undefined;
				}
			}
			return [...result, ...byName.filter((record) => !placed.has(record.id))];
		};
		const build = (parent: string | null, depth: number, seen: Set<string>): TreeNode[] =>
			ordered((children.get(parent) ?? []).filter((record) => !seen.has(record.id))).map(
				(record) => {
					const nested = build(record.id, depth + 1, new Set([...seen, record.id]));
					return {
						id: record.id,
						label: label(record),
						expanded: depth === 0 || open.has(record.id) || undefined,
						children: nested.length ? nested : undefined
					};
				}
			);
		return build(null, 0, new Set());
	});

	const descendants = $derived.by(() => {
		const counts = new Map<string, number>();
		const count = (node: TreeNode): number => {
			const total = (node.children ?? []).reduce((sum, child) => sum + 1 + count(child), 0);
			counts.set(node.id, total);
			return total;
		};
		nodes.forEach(count);
		return counts;
	});

	const controller = createTreeState(() => ({ ...props, nodes }));

	// Checked children of `checkable`, per project, stored at `checkedSrc`.
	let chosenProject = $state<string | undefined>();
	const project = $derived(
		chosenProject && props.projects?.some((item) => item.id === chosenProject)
			? chosenProject
			: (props.project ?? props.projects?.[0]?.id ?? '')
	);
	let checkedLoaded = $state<string[] | undefined>();
	let checkedError = $state('');
	let saving = $state(false);
	const checkedUrl = $derived(
		props.checkedSrc ? props.checkedSrc.replaceAll('{project}', encodeURIComponent(project)) : ''
	);
	$effect(() => {
		const url = checkedUrl;
		checkedLoaded = undefined;
		checkedError = '';
		if (!url) return;
		const controller = new AbortController();
		fetch(url, { signal: controller.signal, headers: { accept: 'application/json' } })
			.then(async (response) => {
				if (!response.ok) throw new Error(`${response.status} ${response.statusText}`.trim());
				const body = (await response.json()) as { checked?: unknown };
				if (!Array.isArray(body.checked)) throw new Error('concepts-invalid-checked');
				checkedLoaded = body.checked.map(String);
			})
			.catch((reason: unknown) => {
				if (!controller.signal.aborted)
					checkedError = reason instanceof Error ? reason.message : String(reason);
			});
		return () => controller.abort();
	});
	const checkedIds = $derived(new Set(checkedLoaded ?? props.checked ?? []));
	/** Children of `checkable`, in the order of the tree. */
	const checkableIds = $derived.by(() => {
		const find = (list: TreeNode[]): TreeNode | undefined => {
			for (const node of list) {
				if (node.id === props.checkable) return node;
				const found = find(node.children ?? []);
				if (found) return found;
			}
			return undefined;
		};
		return props.checkable ? (find(nodes)?.children ?? []).map((node) => node.id) : [];
	});

	async function check(id: string, on: boolean) {
		const next = new Set(checkedIds);
		if (on) next.add(id);
		else next.delete(id);
		const ids = checkableIds.filter((item) => next.has(item));
		checkedLoaded = ids;
		props.oncheck?.(ids);
		const url = checkedUrl;
		if (!url) return;
		saving = true;
		checkedError = '';
		try {
			const response = await fetch(url, {
				method: 'PUT',
				headers: { accept: 'application/json', 'content-type': 'application/json' },
				body: JSON.stringify({ checked: ids })
			});
			if (!response.ok) throw new Error(`${response.status} ${response.statusText}`.trim());
			const body = (await response.json()) as { checked?: unknown };
			if (Array.isArray(body.checked)) checkedLoaded = body.checked.map(String);
		} catch (reason) {
			checkedError = reason instanceof Error ? reason.message : String(reason);
		} finally {
			saving = false;
		}
	}

	return {
		get nodes() {
			return nodes;
		},
		/** The tree as plain text of concept ids, every level (plainText mode). */
		get idsText() {
			return treeText(nodes);
		},
		get controller() {
			return controller;
		},
		get hasConcepts() {
			return !!concepts;
		},
		/** True while `src` is being fetched. */
		get loading() {
			return loading;
		},
		/** Why `src` could not be loaded; `concepts` is shown instead. */
		get error() {
			return error === 'concepts-invalid-response' ? t('invalidResponse') : error;
		},
		/** Rows come from `src`, not from `concepts`. */
		get live() {
			return !!loaded;
		},
		/** Locale the component reads first. */
		get locale() {
			return order[0];
		},
		/** Project whose choice is shown. */
		get project() {
			return project;
		},
		set project(value: string) {
			chosenProject = value;
		},
		/** True when unchecking this concept would leave nothing checked. */
		isLastChecked: (id: string) =>
			checkedIds.has(id) && checkableIds.filter((item) => checkedIds.has(item)).length === 1,
		/** Why the stored choice could not be read or saved. */
		get checkedError() {
			return checkedError === 'concepts-invalid-checked' ? t('invalidChecked') : checkedError;
		},
		/** True while a change of the choice is being saved. */
		get saving() {
			return saving;
		},
		/** True when this concept gets a checkbox. */
		isCheckable: (id: string) => checkableIds.includes(id),
		isChecked: (id: string) => checkedIds.has(id),
		check,
		record: (id: string) => records.get(id),
		/** Number of concepts below this one, at any depth. */
		descendants: (id: string) => descendants.get(id) ?? 0,
		text
	};
}

export default createConceptState;
