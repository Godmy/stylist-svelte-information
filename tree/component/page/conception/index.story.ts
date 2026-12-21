import Conception from '$stylist/tree/component/page/conception/index.svelte';
import type { RecipeConception } from '$stylist/tree/interface/recipe/conception';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/**
 * Concept trees of several tables, one page each. stylist-svelte.online answers `src` with its
 * tables (concept of Translation, taxonomy of Coordination); elsewhere the pages below stay.
 */
export default {
	component: Conception,
	title: 'Conception',
	// A whole page: no sandbox padding, from the top left corner, full height.
	layout: 'fullscreen',
	description:
		'Full page of concept trees: the toolbar switches between tables like a pager and toggles ids, definitions, properties and the plain-text view.',
	args: {
		src: '/api/conception',
		locale: 'ru',
		fallbackLocales: ['en'],
		showIds: false,
		showDefinitions: true,
		showProperties: true,
		plainText: false,
		sources: [
			{
				id: 'substance',
				title: 'Demo · substance',
				database: 'demo',
				table: 'concept',
				concepts: [
					{ id: 'substance', name: { ru: 'Вещество', en: 'Substance' } },
					{
						id: 'liquid',
						parentId: 'substance',
						name: { ru: 'Жидкость', en: 'Liquid' },
						definitions: [
							{ id: 1, text: { ru: 'Вещество, которое течёт', en: 'A substance that flows' } }
						]
					},
					{ id: 'water', parentId: 'liquid', name: { ru: 'Вода', en: 'Water' } },
					{ id: 'solid', parentId: 'substance', name: { ru: 'Твёрдое тело', en: 'Solid' } }
				]
			},
			{
				id: 'software',
				title: 'Demo · software',
				database: 'demo',
				table: 'taxonomy',
				concepts: [
					{
						id: 'stylist',
						name: { en: 'stylist' },
						nameProperties: [{ id: 'k1', text: { en: 'workspace' } }]
					},
					{
						id: 'stylist-svelte',
						parentId: 'stylist',
						name: { en: 'stylist-svelte' },
						nameProperties: [{ id: 'k2', text: { en: 'program' } }]
					},
					{
						id: 'information',
						parentId: 'stylist-svelte',
						name: { en: 'information' },
						nameProperties: [{ id: 'k3', text: { en: 'module' } }]
					},
					{
						id: 'tree',
						parentId: 'information',
						name: { en: 'tree' },
						nameProperties: [{ id: 'k4', text: { en: 'domain' } }],
						definitions: [{ id: 'p4', text: { en: 'modules/information/tree' } }]
					}
				]
			}
		]
	},
	controls: {
		src: { type: 'text', description: 'URL with { sources }; empty shows the demo pages' },
		source: { type: 'text', description: 'Page shown first, e.g. taxonomy' },
		locale: { type: 'select', options: ['ru', 'en', 'es', 'ka', 'zh', 'ar', 'he', 'hi'] },
		showIds: { type: 'boolean' },
		showDefinitions: { type: 'boolean' },
		showProperties: { type: 'boolean' },
		plainText: { type: 'boolean', description: 'Trees as plain text of ids' }
	},
	presets: {
		Demo: { src: '' },
		Taxonomy: { source: 'taxonomy' },
		'Ids as text': { plainText: true },
		English: { locale: 'en' }
	}
} satisfies ContractStory<RecipeConception>;
