import TitleNumber from '$stylist/list/component/atom/title-number/index.svelte';
import type { RecipeTitleNumber } from '$stylist/list/interface/recipe/title-number';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Compact list title with a number on the right. */
export default {
	component: TitleNumber,
	title: 'TitleNumber',
	description: 'Compact list title with a number on the right.',
	args: { title: 'Entities', number: 12 },
	controls: { title: { type: 'text' }, number: { type: 'number', min: 0 } }
} satisfies ContractStory<RecipeTitleNumber>;
