import StoryComponent from '$stylist/dashboard/component/atom/kpiindicator/index.svelte';
import type { RecipeKPIIndicator } from '$stylist/dashboard/interface/recipe/kpi-indicator';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'KPIIndicator',
	description: 'A component for displaying Key Performance Indicators with status and trends.',
	args: { title: 'Active users', value: 1250, trend: 'up', trendValue: 12.5 },
	controls: {
		value: { type: 'number' },
		trendValue: { type: 'number' },
		trend: { type: 'select', options: ['up', 'down', 'neutral'] }
	}
} satisfies ContractStory<
	RecipeKPIIndicator & {
		title?: string;
		currentValue?: string | number;
		targetValue?: string | number;
		unit?: string;
		status?: string | number;
		trend?: string | number;
		trendValue?: string | number;
		size?: string | number;
	}
>;
