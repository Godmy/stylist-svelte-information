import StoryComponent from '$stylist/dashboard/component/organism/stat-card/index.svelte';
import type { RecipeStatCard } from '$stylist/dashboard/interface/recipe/stat-card';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Stat Card',
	description: 'Metric card with trend and description.',
	args: { text: 'Total Components', value: '429', trend: 'up' },
	controls: {
		text: { type: 'text' },
		value: { type: 'text' },
		trend: { type: 'select', options: ['up', 'down', 'neutral'] }
	}
} satisfies ContractStory<
	RecipeStatCard & { text?: string; value?: string; trend?: string | number }
>;
