import DatabaseTables from '$stylist/table/component/page/database-tables/index.svelte';
import type { RecipeDatabaseTables } from '$stylist/table/interface/recipe/database-tables';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: DatabaseTables,
	title: 'Database tables',
	layout: 'fullscreen',
	description:
		'Reads database tables through the owner-only API, like the concept tree.',
	args: { src: '/api/database' }
} satisfies ContractStory<RecipeDatabaseTables>;
