import StoryComponent from '$stylist/dashboard/component/molecule/performance-monitor/index.svelte';
import type { RecipePerformanceMonitor } from '$stylist/dashboard/interface/recipe/performance-monitor';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'PerformanceMonitor Component',
	description: 'A component to display performance metrics with visual indicators',
	args: { title: 'CPU Usage', value: 65, max: 100, unit: '%', status: 'normal' }
} satisfies ContractStory<RecipePerformanceMonitor>;
