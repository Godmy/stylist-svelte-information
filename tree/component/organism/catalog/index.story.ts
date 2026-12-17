import Catalog from '$stylist/tree/component/organism/catalog/index.svelte';
import type { RecipeCatalog } from '$stylist/tree/interface/recipe/catalog';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/**
 * Composition of the libraries a project uses: each library is a root, its modules and domains
 * below. Concepts (kinds, enumerations) are not catalog rows; they live in tree/molecule/concept.
 */
export default {
	component: Catalog,
	title: 'Catalog',
	description:
		'Composition of the libraries: every library is a root with its modules and domains; searchable and editable.',
	args: {
		// stylist-svelte.online answers with the library composition only; elsewhere the rows below stay.
		src: '/api/portfolio/catalog',
		saveSrc: '/api/portfolio/catalog',
		title: 'Libraries',
		activeKey: 'is_visible',
		storageKey: 'stylist-catalog-story',
		// Columns the site lets a library part change, plus read-only identity.
		fields: [
			{ key: 'caption', header: 'Caption', required: true },
			{ key: 'description', header: 'Description', kind: 'textarea' },
			{ key: 'url', header: 'URL', nullable: true, visible: true },
			{ key: 'is_visible', header: 'Visible', kind: 'boolean' },
			{ key: 'weight', header: 'Weight' },
			{ key: 'name', header: 'Name', editable: false },
			{ key: 'parent_id', header: 'Parent', kind: 'reference', editable: false },
			{ key: 'id', header: 'Id', editable: false }
		],
		rows: [
			{ id: 'lankatour', name: 'lankatour', parent_id: null, caption: 'lankatour', is_visible: 1 },
			{
				id: 'lankatour-tours',
				name: 'tours',
				parent_id: 'lankatour',
				caption: 'tours',
				url: 'https://lankatour.example/tours',
				is_visible: 1
			},
			{
				id: 'lankatour-booking',
				name: 'booking',
				parent_id: 'lankatour',
				caption: 'booking',
				is_visible: 0
			},
			{
				id: 'stylist-svelte',
				name: 'stylist-svelte',
				parent_id: null,
				caption: 'stylist-svelte',
				url: 'https://stylist-svelte.online',
				is_visible: 1
			},
			{
				id: 'stylist-svelte-information',
				name: 'information',
				parent_id: 'stylist-svelte',
				caption: 'information',
				is_visible: 1
			},
			{
				id: 'stylist-svelte-tree',
				name: 'tree',
				parent_id: 'stylist-svelte-information',
				caption: 'tree',
				is_visible: 1
			},
			{
				id: 'stylist-svelte-table',
				name: 'table',
				parent_id: 'stylist-svelte-information',
				caption: 'table',
				is_visible: 1
			},
			{
				id: 'stylist-svelte-design-system',
				name: 'design-system',
				parent_id: 'stylist-svelte',
				caption: 'design-system',
				is_visible: 1
			},
			{
				id: 'stylist-svelte-theme',
				name: 'theme',
				parent_id: 'stylist-svelte-design-system',
				caption: 'theme',
				is_visible: 1
			}
		]
	},
	controls: {
		src: { type: 'text', description: 'URL with { rows }; empty shows the rows below' },
		title: { type: 'text' },
		readonly: { type: 'boolean' }
	},
	presets: {
		Demo: { src: '', saveSrc: '', selectedId: 'stylist-svelte-tree' },
		'Read only': { readonly: true }
	}
} satisfies ContractStory<RecipeCatalog>;
