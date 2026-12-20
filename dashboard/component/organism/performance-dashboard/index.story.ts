import StoryComponent from '$stylist/dashboard/component/organism/performance-dashboard/index.svelte';
import type { RecipePerformanceDashboard } from '$stylist/dashboard/interface/recipe/performance-dashboard';
import type { ContractStory } from '$stylist/html/interface/contract/story';
import { TOKEN_CONTROLLER_TYPE } from '$stylist/domain/const/map/controller-type';

export default {
	component: StoryComponent,
	title: 'PerformanceDashboard',
	description: 'Performance dashboard component for displaying key metrics.',
	args: {
		title: 'Performance Dashboard',
		subtitle: 'Key business metrics for the selected time range',
		metrics: [
			{
				id: 'revenue',
				title: 'Total Revenue',
				value: '$45,231.89',
				change: 20.1,
				changeType: 'positive',
				icon: 'cabinet-dollar-rate',
				color: 'bg-[--color-success-500]'
			},
			{
				id: 'subscribers',
				title: 'Subscriptions',
				value: '+2350',
				change: 180.1,
				changeType: 'positive',
				icon: 'cabinet-users',
				color: 'bg-[--color-primary-500]'
			},
			{
				id: 'sales',
				title: 'Sales',
				value: '+12,234',
				change: 19,
				changeType: 'positive',
				icon: 'cart-summary',
				color: 'bg-[--color-accent-500]'
			},
			{
				id: 'active',
				title: 'Active Now',
				value: '573',
				change: 201,
				changeType: 'positive',
				icon: 'eye',
				color: 'bg-[--color-warning-500]'
			}
		],
		timeRange: '7d',
		showTimeRangeSelector: true
	},
	controls: {
		timeRange: { type: TOKEN_CONTROLLER_TYPE.SELECT, options: ['1d', '7d', '30d', '90d'] },
		showTimeRangeSelector: { type: TOKEN_CONTROLLER_TYPE.BOOLEAN }
	}
} satisfies ContractStory<RecipePerformanceDashboard>;
