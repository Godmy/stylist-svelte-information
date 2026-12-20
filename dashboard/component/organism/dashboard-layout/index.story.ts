import StoryComponent from '$stylist/dashboard/component/organism/dashboard-layout/index.svelte';
import type { RecipeDashboardLayout } from '$stylist/dashboard/interface/recipe/dashboard-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';
import { TOKEN_CONTROLLER_TYPE } from '$stylist/domain/const/map/controller-type';

export default {
	component: StoryComponent,
	title: 'DashboardLayout',
	description: 'A layout component for dashboards with header and sidebar.',
	args: { collapsibleSidebar: true, showSidebarToggle: true, variant: 'default' },
	controls: {
		collapsibleSidebar: { type: TOKEN_CONTROLLER_TYPE.BOOLEAN },
		showSidebarToggle: { type: TOKEN_CONTROLLER_TYPE.BOOLEAN },
		variant: { type: TOKEN_CONTROLLER_TYPE.SELECT, options: ['default', 'compact', 'spacious'] }
	}
} satisfies ContractStory<
	RecipeDashboardLayout & {
		collapsibleSidebar?: boolean;
		showSidebarToggle?: boolean;
		variant?: string | number;
	}
>;
