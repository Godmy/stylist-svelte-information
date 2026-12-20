import { TOKEN_COLOR_TONE } from '$stylist/design-token/const/array/color-tone';
import StoryComponent from '$stylist/chart/component/molecule/legend-item/index.svelte';
import type { RecipeLegendItem } from '$stylist/chart/interface/recipe/legend-item';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Molecules / Information / Chart / LegendItem',
	description: 'Legend row with type icon, count badge and optional interaction.',
	args: {
		label: 'GraphQL Object',
		type: 'object',
		count: 5,
		variant: 'primary',
		active: true,
		interactive: true
	},
	controls: {
		label: { type: 'text' },
		type: { type: 'select', options: ['object', 'interface', 'union', 'enum', 'scalar', 'input'] },
		count: { type: 'number', min: 0 },
		variant: {
			type: 'select',
			options: TOKEN_COLOR_TONE.filter((value) =>
				['default', 'primary', 'secondary', 'success', 'warning', 'danger'].includes(value)
			)
		},
		active: { type: 'boolean' },
		interactive: { type: 'boolean' }
	}
} satisfies ContractStory<
	RecipeLegendItem & {
		label?: string;
		type?: string | number;
		count?: number;
		variant?: string | number;
		active?: boolean;
		interactive?: boolean;
	}
>;
