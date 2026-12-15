import TreeComposite from '$stylist/tree/component/molecule/tree-composite/index.svelte';
import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: TreeComposite,
	title: 'TreeComposite',
	description:
		'Same node contract, with a recursive child group. Select Document, then add a section: selection is preserved.',
	args: { node: { id: 'document', label: 'Document' } },
	presets: {
		Branch: {
			node: {
				id: 'document',
				label: 'Document',
				expanded: true,
				children: [{ id: 'section', label: 'Section' }]
			}
		}
	}
} satisfies ContractStory<RecipeTreeComponent>;
