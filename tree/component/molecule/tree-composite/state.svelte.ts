import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
import type { TreeNode } from '$stylist/tree/type/object/tree-node';
import type { TokenIconName } from '$stylist/svg/type/alias/icon-name';
import createTreeState from '$stylist/tree/function/state/tree/state.svelte';

/**
 * Demonstration state of the explorer story: icons, statuses and the selected path.
 * The controller stays mounted when a branch acquires a new section.
 */
export function createTreeStoryState(getProps: () => RecipeTreeComponent) {
	const props = $derived(getProps());
	let added = $state(0);
	// Story annotations by node id; unknown ids render without a status.
	const statuses: Record<string, { label: string; tone: string }> = {
		'guide/introduction': { label: 'Stable', tone: 'success' },
		'guide/installation/npm': { label: 'Stable', tone: 'success' },
		'guide/installation/yarn': { label: 'Stable', tone: 'success' },
		'guide/installation/cdn': { label: 'Deprecated', tone: 'danger' },
		'guide/theming/tokens': { label: 'Stable', tone: 'success' },
		'guide/theming/dark-mode': { label: 'Beta', tone: 'warning' },
		'guide/theming/localization': { label: 'New', tone: 'info' },
		'guide/components/tree': { label: 'New', tone: 'info' },
		'guide/components/button': { label: 'Stable', tone: 'success' },
		'guide/components/dialog': { label: 'Draft', tone: 'neutral' },
		'guide/changelog': { label: '2.1.0', tone: 'neutral' },
		'files/tree-composite/index.svelte': { label: 'M', tone: 'warning' },
		'files/tree-composite/index.story.svelte': { label: 'M', tone: 'warning' },
		'files/tree-composite/state.svelte.ts': { label: 'A', tone: 'success' },
		'files/tree-component/index.svelte': { label: 'M', tone: 'warning' },
		'files/README.md': { label: 'D', tone: 'danger' }
	};
	const node = $derived.by(() => {
		const sections = Array.from({ length: added }, (_, index) => ({
			id: `${props.node.id}/section-${index + 1}`,
			label: `New section ${index + 1}`
		}));
		return sections.length
			? { ...props.node, children: [...(props.node.children ?? []), ...sections] }
			: props.node;
	});
	const controller = createTreeState(() => ({ nodes: [node] }));
	const path = $derived.by(() => {
		const visit = (item: TreeNode, trail: string[]): string[] | undefined => {
			const next = [...trail, item.label];
			if (item.id === controller.selectedId) return next;
			for (const child of item.children ?? []) {
				const found = visit(child, next);
				if (found) return found;
			}
		};
		return visit(node, []) ?? [];
	});
	function count(item: TreeNode): number {
		return (item.children ?? []).reduce(
			(total, child) => total + (child.children?.length ? count(child) : 1),
			0
		);
	}
	return {
		get node() {
			return node;
		},
		get path() {
			return path;
		},
		controller,
		icon(item: TreeNode): TokenIconName {
			if (item.id === node.id) return item.id.startsWith('files') ? 'package' : 'layers';
			if (item.children?.length) return controller.isOpen(item) ? 'folder-open' : 'folder';
			if (/\.(svelte|ts|js)$/.test(item.label)) return 'file-code';
			return 'file-text';
		},
		status(item: TreeNode) {
			return statuses[item.id];
		},
		count(item: TreeNode) {
			return item.children?.length ? count(item) : 0;
		},
		addSection() {
			added += 1;
			controller.toggle(node, true);
		}
	};
}

export default createTreeStoryState;
