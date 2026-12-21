import type { RecipeConception } from '$stylist/tree/interface/recipe/conception';
import type { ConceptionSource } from '$stylist/tree/type/object/conception-source';
import { useMessage } from '$stylist/localization/function/hook/use-message';
import { TREE_CONCEPTION_MESSAGE } from '$stylist/tree/const/record/conception-message';

/** Pages of the conception page (one table each), the chosen page and the toolbar switches. */
export function createConceptionState(getProps: () => RecipeConception) {
	const t = useMessage(TREE_CONCEPTION_MESSAGE);
	const props = $derived(getProps());
	let loaded = $state<ConceptionSource[] | undefined>();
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
				const body = (await response.json()) as { sources?: unknown };
				if (!Array.isArray(body.sources)) throw new Error('conception-invalid-response');
				loaded = body.sources as ConceptionSource[];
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
	const sources = $derived(loaded ?? props.sources ?? []);

	let chosen = $state<string | undefined>();
	const index = $derived.by(() => {
		for (const id of [chosen, props.source]) {
			const found = id ? sources.findIndex((item) => item.id === id) : -1;
			if (found >= 0) return found;
		}
		return 0;
	});

	let idsOverride = $state<boolean | undefined>();
	let definitionsOverride = $state<boolean | undefined>();
	let propertiesOverride = $state<boolean | undefined>();
	let textOverride = $state<boolean | undefined>();

	function choose(id: string) {
		if (!sources.some((item) => item.id === id) || id === sources[index]?.id) return;
		chosen = id;
		props.onSourceChange?.(id);
	}

	return {
		get sources() {
			return sources;
		},
		/** The page shown now. */
		get current(): ConceptionSource | undefined {
			return sources[index];
		},
		/** Number of the page shown now, from 1. */
		get page() {
			return index + 1;
		},
		/** Shows the page with this number, from 1. */
		goTo(page: number) {
			const item = sources[page - 1];
			if (item) choose(item.id);
		},
		choose,
		get loading() {
			return loading;
		},
		get error() {
			return error === 'conception-invalid-response' ? t('invalidResponse') : error;
		},
		get showIds() {
			return idsOverride ?? props.showIds ?? false;
		},
		set showIds(value: boolean) {
			idsOverride = value;
		},
		get showDefinitions() {
			return definitionsOverride ?? props.showDefinitions ?? true;
		},
		set showDefinitions(value: boolean) {
			definitionsOverride = value;
		},
		get showProperties() {
			return propertiesOverride ?? props.showProperties ?? true;
		},
		set showProperties(value: boolean) {
			propertiesOverride = value;
		},
		get plainText() {
			return textOverride ?? props.plainText ?? false;
		},
		set plainText(value: boolean) {
			textOverride = value;
		}
	};
}

export default createConceptionState;
