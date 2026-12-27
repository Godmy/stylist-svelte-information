import ListTextNumber from '$stylist/list/component/molecule/list-text-number/index.svelte';
import type { RecipeListTextNumber } from '$stylist/list/interface/recipe/list-text-number';
import type { ContractStory } from '$stylist/html/interface/contract/story';

const items = [
	{ id: 'clickable', text: 'clickable', number: 3 },
	{ id: 'hoverable', text: 'hoverable', number: 2 },
	{ id: 'focusable', text: 'focusable', number: 3 }
];

/** Text list with numbers; index.story.svelte keeps the active id onSelect reports. */
export default {
	component: ListTextNumber,
	title: 'ListTextNumber',
	description: 'Scrollable text list with numbers, an active row and optional titled sections.',
	args: { items, title: 'Entities', activeId: 'clickable', emptyText: 'Nothing to show' },
	controls: {
		title: { type: 'text' },
		activeId: { type: 'select', options: items.map((item) => item.id) },
		draggable: { type: 'boolean' },
		emptyText: { type: 'text' }
	},
	presets: {
		Groups: {
			groups: [
				{ title: 'molecule', items: items.slice(0, 1) },
				{ title: 'atom', items: items.slice(1) }
			]
		},
		Empty: { items: [] }
	}
} satisfies ContractStory<RecipeListTextNumber>;
