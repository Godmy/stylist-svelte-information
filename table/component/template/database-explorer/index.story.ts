import DatabaseExplorer from '$stylist/table/component/template/database-explorer/index.svelte';
import type { RecipeDatabaseExplorer } from '$stylist/table/interface/recipe/database-explorer';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: DatabaseExplorer,
	title: 'Database explorer',
	description: 'Select concept or locale, search rows and toggle columns in the offline example.',
	args: { title: 'Example database', initialTable: 'concept' },
	presets: { Empty: { tables: [] }, Locales: { initialTable: 'locale' } }
} satisfies ContractStory<RecipeDatabaseExplorer>;
