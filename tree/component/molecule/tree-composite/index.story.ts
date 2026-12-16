import TreeComposite from '$stylist/tree/component/molecule/tree-composite/index.svelte';
import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Explorer panel: one recursive node shell renders every level with icons, counts and statuses. */
export default {
	component: TreeComposite,
	title: 'TreeComposite',
	description:
		'Explorer built from one recursive node. Folders count their pages, statuses sit at the end of the row, and the footer shows the selected path. Add a section: selection and expansion survive.',
	args: {
		node: {
			id: 'guide',
			label: 'Stylist guide',
			expanded: true,
			children: [
				{ id: 'guide/introduction', label: 'Introduction' },
				{
					id: 'guide/installation',
					label: 'Installation',
					children: [
						{ id: 'guide/installation/npm', label: 'npm' },
						{ id: 'guide/installation/yarn', label: 'Yarn' },
						{ id: 'guide/installation/cdn', label: 'CDN build' }
					]
				},
				{
					id: 'guide/theming',
					label: 'Theming',
					expanded: true,
					children: [
						{ id: 'guide/theming/tokens', label: 'Design tokens' },
						{ id: 'guide/theming/dark-mode', label: 'Dark mode' },
						{ id: 'guide/theming/localization', label: 'Localization' }
					]
				},
				{
					id: 'guide/components',
					label: 'Components',
					expanded: true,
					children: [
						{ id: 'guide/components/tree', label: 'Tree' },
						{ id: 'guide/components/button', label: 'Button' },
						{ id: 'guide/components/dialog', label: 'Dialog', disabled: true }
					]
				},
				{ id: 'guide/changelog', label: 'Changelog' }
			]
		}
	},
	presets: {
		'Project files': {
			node: {
				id: 'files',
				label: 'stylist-svelte',
				expanded: true,
				children: [
					{
						id: 'files/tree-composite',
						label: 'tree-composite',
						expanded: true,
						children: [
							{ id: 'files/tree-composite/index.svelte', label: 'index.svelte' },
							{ id: 'files/tree-composite/index.story.svelte', label: 'index.story.svelte' },
							{ id: 'files/tree-composite/index.story.ts', label: 'index.story.ts' },
							{ id: 'files/tree-composite/state.svelte.ts', label: 'state.svelte.ts' }
						]
					},
					{
						id: 'files/tree-component',
						label: 'tree-component',
						children: [
							{ id: 'files/tree-component/index.svelte', label: 'index.svelte' },
							{ id: 'files/tree-component/index.story.ts', label: 'index.story.ts' }
						]
					},
					{ id: 'files/README.md', label: 'README.md' }
				]
			}
		},
		'Long labels': {
			node: {
				id: 'long',
				label: 'Research archive',
				expanded: true,
				children: [
					{
						id: 'long/quarterly',
						label:
							'Quarterly accessibility review of navigation patterns across every product surface',
						expanded: true,
						children: [
							{
								id: 'long/quarterly/keyboard',
								label:
									'Keyboard traversal of nested trees with disabled branches and inline editors'
							}
						]
					}
				]
			}
		},
		Leaf: { node: { id: 'guide/changelog', label: 'Changelog' } }
	}
} satisfies ContractStory<RecipeTreeComponent>;
