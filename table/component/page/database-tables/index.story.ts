import DatabaseTables from '$stylist/table/component/page/database-tables/index.svelte';
import type { RecipeDatabaseTables } from '$stylist/table/interface/recipe/database-tables';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: DatabaseTables,
	title: 'Database tables',
	layout: 'fullscreen',
	description:
		'Browse tables from the owner-only API. The local presets require the corresponding SQLite files.',
	args: { src: '/api/database' },
	presets: {
		Localization: { src: '/api/database?database=localization' },
		Stalin: { src: '/api/database?database=stalin' },
		Science: { src: '/api/database?database=science' }
	}
} satisfies ContractStory<RecipeDatabaseTables>;
