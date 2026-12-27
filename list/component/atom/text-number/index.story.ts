import TextNumber from '$stylist/list/component/atom/text-number/index.svelte';
import type { RecipeTextNumber } from '$stylist/list/interface/recipe/text-number';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Selectable text row with a number on the right. */
export default {
	component: TextNumber,
	title: 'TextNumber',
	description: 'Selectable text row with a number on the right.',
	args: {
		text: 'filter-bar',
		number: 3,
		title: 'table/component/molecule/filter-bar',
		active: false,
		draggable: false
	},
	controls: {
		text: { type: 'text' },
		number: { type: 'number', min: 0 },
		title: { type: 'text' },
		active: { type: 'boolean' },
		draggable: { type: 'boolean' }
	},
	presets: { Active: { active: true } }
} satisfies ContractStory<RecipeTextNumber>;
