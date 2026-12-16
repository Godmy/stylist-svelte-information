import DatabaseStylist from '$stylist/table/component/page/database-stylist/index.svelte';
import type { RecipeDatabaseStylist } from '$stylist/table/interface/recipe/database-stylist';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: DatabaseStylist,
	title: 'Stylist database',
	description:
		'Reads the actual Stylist database through the owner-only API, like the concept tree.',
	args: { src: '/api/database' }
} satisfies ContractStory<RecipeDatabaseStylist>;
