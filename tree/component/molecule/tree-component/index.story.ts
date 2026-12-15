import TreeComponent from '$stylist/tree/component/molecule/tree-component/index.svelte';
import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: TreeComponent,
	title: 'TreeComponent',
	description:
		'Selectable node with arbitrary content. Editing controls keep their own interactions.',
	args: { node: { id: 'document', label: 'Document' } },
	context: {
		kind: 'element',
		tag: 'div',
		attrs: { role: 'tree', 'aria-label': 'Documents' },
		children: [{ kind: 'outlet' }]
	},
	content: [
		{
			kind: 'element',
			tag: 'label',
			children: [
				{ kind: 'text', value: 'Document title ' },
				{ kind: 'element', tag: 'input', attrs: { value: 'Draft', 'aria-label': 'Document title' } }
			]
		}
	]
} satisfies ContractStory<RecipeTreeComponent>;
