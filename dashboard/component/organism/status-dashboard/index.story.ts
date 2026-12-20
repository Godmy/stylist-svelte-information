import { TOKEN_SIZE } from '$stylist/design-token/const/array/size';
import StoryComponent from '$stylist/dashboard/component/organism/status-dashboard/index.svelte';
import type { RecipeStatusDashboard } from '$stylist/dashboard/interface/recipe/status-dashboard';
import type { ContractStory } from '$stylist/html/interface/contract/story';
import { TOKEN_CONTROLLER_TYPE } from '$stylist/domain/const/map/controller-type';

export default {
	component: StoryComponent,
	title: 'StatusDashboard',
	description: 'Status dashboard component for monitoring system status.',
	args: {
		items: [
			{
				id: 'api-service',
				title: 'API Service',
				description: 'Core API functionality',
				status: 'success',
				value: 'Operational'
			},
			{
				id: 'database',
				title: 'Database',
				description: 'Data storage and retrieval',
				status: 'warning',
				value: 'Degraded Performance'
			},
			{
				id: 'frontend',
				title: 'Frontend',
				description: 'User interface availability',
				status: 'error',
				value: 'Outage'
			},
			{
				id: 'payments',
				title: 'Payment Gateway',
				description: 'Processing payments',
				status: 'pending',
				value: 'Investigating'
			}
		],
		layout: 'horizontal',
		size: 'md'
	},
	controls: {
		layout: { type: TOKEN_CONTROLLER_TYPE.SELECT, options: ['horizontal', 'vertical'] },
		size: {
			type: TOKEN_CONTROLLER_TYPE.SELECT,
			options: TOKEN_SIZE.filter((value) => ['sm', 'md', 'lg'].includes(value))
		}
	}
} satisfies ContractStory<RecipeStatusDashboard>;
