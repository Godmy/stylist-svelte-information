import Concept from '$stylist/tree/component/molecule/concept/index.svelte';
import type { RecipeConcept } from '$stylist/tree/interface/recipe/concept';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/**
 * Rows of the concept tables (concept, concept_name, concept_definition, concept_property,
 * concept_property_link) shaped as ConceptRecord; language columns are keys of each text.
 */
export default {
	component: Concept,
	title: 'Concept',
	description:
		'Concept tree from the knowledge-base tables: names, definitions and properties in the chosen language, with fallback to other columns.',
	args: {
		// stylist-svelte.online answers with the live concept tables; elsewhere the rows below stay.
		src: '/api/concepts',
		locale: 'ru',
		fallbackLocales: ['en'],
		showDefinitions: true,
		showProperties: true,
		showIds: false,
		'aria-label': 'Concepts',
		concepts: [
			{
				id: 'substance',
				name: { ru: 'Вещество', en: 'Substance' },
				definitions: [
					{
						id: 1,
						text: {
							ru: 'То, из чего состоят физические тела',
							en: 'What physical bodies are made of'
						}
					}
				]
			},
			{
				id: 'liquid',
				parentId: 'substance',
				name: { ru: 'Жидкость', en: 'Liquid' },
				definitions: [
					{
						id: 2,
						text: {
							ru: 'Вещество, которое течёт и принимает форму сосуда',
							en: 'A substance that flows and takes the shape of its container'
						}
					}
				]
			},
			{
				id: 'water',
				parentId: 'liquid',
				name: { ru: 'Вода', en: 'Water' },
				nameProperties: [
					{ id: 1, text: { ru: 'мокрая', en: 'wet' } },
					{ id: 2, text: { ru: 'H2O', en: 'H2O' } }
				],
				definitions: [
					{
						id: 3,
						text: { ru: 'Жидкость', en: 'Liquid' },
						properties: [{ id: 3, text: { ru: 'прозрачная', en: 'transparent' } }]
					}
				]
			},
			{
				id: 'oil',
				parentId: 'liquid',
				name: { en: 'Oil' },
				definitions: [{ id: 4, text: { en: 'A viscous liquid that does not mix with water' } }]
			},
			{
				id: 'solid',
				parentId: 'substance',
				name: { ru: 'Твёрдое тело', en: 'Solid' },
				definitions: [
					{
						id: 5,
						text: { ru: 'Вещество, сохраняющее форму', en: 'A substance that keeps its shape' }
					}
				]
			}
		]
	},
	controls: {
		src: { type: 'text', description: 'URL with { concepts }; empty shows the rows below' },
		locale: { type: 'select', options: ['ru', 'en', 'es', 'ka', 'zh', 'ar', 'he', 'hi'] },
		showDefinitions: { type: 'boolean' },
		showProperties: { type: 'boolean' },
		showIds: { type: 'boolean' },
		plainText: { type: 'boolean', description: 'The tree as plain text of concept ids' },
		selectedId: { type: 'text', description: 'Concept id to highlight, e.g. water' },
		checkable: {
			type: 'text',
			description: 'Concept whose children get checkboxes, e.g. task-stage'
		},
		checkedSrc: {
			type: 'text',
			description: 'Stored choice per project; {project} is replaced with the chosen one'
		}
	},
	presets: {
		Demo: { src: '', selectedId: 'water' },
		English: { locale: 'en' },
		'Names only': { showDefinitions: false, showProperties: false },
		'With ids': { showIds: true },
		'Ids as text': { plainText: true },
		'Demo ids as text': { src: '', plainText: true },
		// Portfolio metrics chosen here become the columns of management/portfolio (site table
		// portfolio_column, one choice per program of the concept `software`).
		'Portfolio columns': {
			checkable: 'portfolio-metric',
			checkedSrc: '/api/portfolio/columns?project={project}',
			selectedId: 'portfolio-metric',
			showDefinitions: false,
			projects: [
				{ id: 'stylist-svelte', label: 'stylist-svelte' },
				{ id: 'stylist-svelte.online', label: 'stylist-svelte.online' },
				{ id: 'stylist-indexation', label: 'stylist-indexation' },
				{ id: 'stylist-samo-analyze', label: 'stylist-samo-analyze' },
				{ id: 'vibe-manager', label: 'vibe-manager' }
			]
		},
		'Demo checks': { src: '', checkable: 'liquid', checked: ['water'], selectedId: 'water' }
	}
} satisfies ContractStory<RecipeConcept>;
