import StoryComponent from '$stylist/dashboard/component/molecule/stats-card/index.svelte';
import type { RecipeStatsCard } from '$stylist/dashboard/interface/recipe/stats-card';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'StatsCard',
	description: 'Compact KPI card with trend indicator.',
	args: {
		text: 'Active users',
		value: '12,480',
		trend: 'up',
		trendValue: '+8.4%',
		description: 'vs previous week'
	},
	controls: {
		text: { type: 'text' },
		value: { type: 'text' },
		trend: { type: 'select', options: ['up', 'down', 'neutral'] },
		trendValue: { type: 'text' },
		description: { type: 'text' }
	}
} satisfies ContractStory<RecipeStatsCard>;
