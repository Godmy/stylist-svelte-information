import FlatTree from '$stylist/tree/component/molecule/flat-tree/index.svelte';
import type { RecipeTree } from '$stylist/tree/interface/recipe/tree';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Static snapshot of the library workspace: modules and their domains, private ones included. */
export default {
	component: FlatTree,
	title: 'FlatTree',
	description:
		'Library workspace tree: modules → module → domain, private modules included. Node ids are paths from stylist-svelte.',
	args: {
		nodes: [
			{
				id: 'modules',
				label: 'modules',
				expanded: true,
				children: [
					{
						id: 'modules/architecture',
						label: 'architecture',
						children: [
							{ id: 'modules/architecture/canvas', label: 'canvas' },
							{ id: 'modules/architecture/erd', label: 'erd' },
							{ id: 'modules/architecture/graph', label: 'graph' },
							{ id: 'modules/architecture/idef-zero', label: 'idef-zero' },
							{ id: 'modules/architecture/treejs', label: 'treejs' },
							{ id: 'modules/architecture/webgl', label: 'webgl' },
							{ id: 'modules/architecture/workspace', label: 'workspace' }
						]
					},
					{
						id: 'modules/business',
						label: 'business',
						children: [
							{ id: 'modules/business/admin', label: 'admin' },
							{ id: 'modules/business/booking', label: 'booking' },
							{ id: 'modules/business/cool-air', label: 'cool-air' },
							{ id: 'modules/business/farm', label: 'farm' },
							{ id: 'modules/business/sakartvelo', label: 'sakartvelo' },
							{ id: 'modules/business/school', label: 'school' },
							{ id: 'modules/business/spanish', label: 'spanish' },
							{ id: 'modules/business/stuff', label: 'stuff' },
							{ id: 'modules/business/travel', label: 'travel' },
							{ id: 'modules/business/wbd', label: 'wbd' },
							{ id: 'modules/business/yoga', label: 'yoga' }
						]
					},
					{
						id: 'modules/customer',
						label: 'customer',
						children: [
							{ id: 'modules/customer/ai', label: 'ai' },
							{ id: 'modules/customer/auth', label: 'auth' },
							{ id: 'modules/customer/chat', label: 'chat' },
							{ id: 'modules/customer/landing', label: 'landing' },
							{ id: 'modules/customer/social', label: 'social' },
							{ id: 'modules/customer/user', label: 'user' }
						]
					},
					{
						id: 'modules/design-system',
						label: 'design-system',
						children: [
							{ id: 'modules/design-system/design-token', label: 'design-token' },
							{ id: 'modules/design-system/html', label: 'html' },
							{ id: 'modules/design-system/layout', label: 'layout' },
							{ id: 'modules/design-system/localization', label: 'localization' },
							{ id: 'modules/design-system/mathml', label: 'mathml' },
							{ id: 'modules/design-system/svg', label: 'svg' },
							{ id: 'modules/design-system/theme', label: 'theme' },
							{ id: 'modules/design-system/typography', label: 'typography' }
						]
					},
					{
						id: 'modules/global',
						label: 'global',
						children: [
							{ id: 'modules/global/commerce', label: 'commerce' },
							{ id: 'modules/global/geo', label: 'geo' },
							{ id: 'modules/global/maplibre', label: 'maplibre' },
							{ id: 'modules/global/product', label: 'product' },
							{ id: 'modules/global/weather', label: 'weather' }
						]
					},
					{
						id: 'modules/information',
						label: 'information',
						expanded: true,
						children: [
							{ id: 'modules/information/audio', label: 'audio' },
							{ id: 'modules/information/chart', label: 'chart' },
							{ id: 'modules/information/content', label: 'content' },
							{ id: 'modules/information/image', label: 'image' },
							{ id: 'modules/information/list', label: 'list' },
							{ id: 'modules/information/notification', label: 'notification' },
							{ id: 'modules/information/table', label: 'table' },
							{ id: 'modules/information/tree', label: 'tree' },
							{ id: 'modules/information/video', label: 'video' }
						]
					},
					{
						id: 'modules/interaction',
						label: 'interaction',
						children: [
							{ id: 'modules/interaction/animation', label: 'animation' },
							{ id: 'modules/interaction/button', label: 'button' },
							{ id: 'modules/interaction/calendar', label: 'calendar' },
							{ id: 'modules/interaction/control', label: 'control' },
							{ id: 'modules/interaction/dialog', label: 'dialog' },
							{ id: 'modules/interaction/file', label: 'file' },
							{ id: 'modules/interaction/form', label: 'form' },
							{ id: 'modules/interaction/input', label: 'input' },
							{ id: 'modules/interaction/menu', label: 'menu' },
							{ id: 'modules/interaction/navigation', label: 'navigation' },
							{ id: 'modules/interaction/pager', label: 'pager' },
							{ id: 'modules/interaction/search', label: 'search' }
						]
					},
					{
						id: 'modules/management',
						label: 'management',
						children: [
							{ id: 'modules/management/access-control', label: 'access-control' },
							{ id: 'modules/management/management', label: 'management' },
							{ id: 'modules/management/object-registry', label: 'object-registry' },
							{ id: 'modules/management/portfolio', label: 'portfolio' },
							{ id: 'modules/management/task-processor', label: 'task-processor' }
						]
					},
					{
						id: 'modules/network',
						label: 'network',
						children: [
							{ id: 'modules/network/content-factory', label: 'content-factory' },
							{ id: 'modules/network/social-network', label: 'social-network' }
						]
					},
					{
						id: 'modules/prototype',
						label: 'prototype',
						children: [
							{ id: 'modules/prototype/blender', label: 'blender' },
							{ id: 'modules/prototype/demo', label: 'demo' },
							{ id: 'modules/prototype/motion', label: 'motion' },
							{ id: 'modules/prototype/presentation', label: 'presentation' },
							{ id: 'modules/prototype/prototype-shop', label: 'prototype-shop' },
							{ id: 'modules/prototype/scratch', label: 'scratch' }
						]
					},
					{
						id: 'modules/sandbox',
						label: 'sandbox',
						children: [
							{ id: 'modules/sandbox/development', label: 'development' },
							{ id: 'modules/sandbox/domain', label: 'domain' },
							{ id: 'modules/sandbox/server', label: 'server' },
							{ id: 'modules/sandbox/token', label: 'token' },
							{ id: 'modules/sandbox/tools', label: 'tools' }
						]
					},
					{
						id: 'modules/science',
						label: 'science',
						children: [
							{ id: 'modules/science/analytics', label: 'analytics' },
							{ id: 'modules/science/audience', label: 'audience' },
							{ id: 'modules/science/brand-management', label: 'brand-management' },
							{ id: 'modules/science/chemistry', label: 'chemistry' },
							{ id: 'modules/science/content-management', label: 'content-management' },
							{ id: 'modules/science/copywriting', label: 'copywriting' },
							{ id: 'modules/science/education', label: 'education' },
							{ id: 'modules/science/marketing', label: 'marketing' },
							{ id: 'modules/science/media-planning', label: 'media-planning' },
							{ id: 'modules/science/sales-funnels', label: 'sales-funnels' },
							{ id: 'modules/science/semiotics', label: 'semiotics' },
							{ id: 'modules/science/storytelling', label: 'storytelling' },
							{ id: 'modules/science/ux', label: 'ux' },
							{ id: 'modules/science/visual-design', label: 'visual-design' }
						]
					}
				]
			}
		],
		selectedId: 'modules/information/tree',
		'aria-label': 'Library modules'
	},
	controls: {
		selectedId: {
			type: 'text',
			description: 'Path of the highlighted node, e.g. modules/information/tree'
		}
	},
	presets: { 'No Selection': { selectedId: '' } }
} satisfies ContractStory<RecipeTree>;
