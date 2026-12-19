import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const TREE_CONCEPT_MESSAGE = {
	id: 'tree/component/molecule/concept',
	role: {
		fallback: 'hint',
		nested: 'hint',
		ids: 'aria-label',
		loading: 'status',
		unavailable: 'status',
		project: 'label',
		title: 'aria-label',
		choiceFailed: 'status',
		empty: 'empty',
		invalidResponse: 'status',
		invalidChecked: 'status'
	},
	text: {
		en: {
			fallback: 'No {locale} text, shown in {fallback}',
			nested: {
				one: '{count} nested concept',
				other: '{count} nested concepts'
			},
			ids: 'Concept ids',
			loading: 'Loading concepts…',
			unavailable: 'Concepts from {src} are unavailable ({error}); showing the given rows.',
			project: 'Project',
			title: 'Concepts',
			choiceFailed: 'The choice could not be read or saved ({error}).',
			empty: 'No concepts yet.',
			invalidResponse: 'No concepts in the answer',
			invalidChecked: 'No checked ids in the answer'
		},
		ru: {
			fallback: 'Нет текста на языке {locale}, показан язык {fallback}',
			nested: {
				one: '{count} вложенное понятие',
				few: '{count} вложенных понятия',
				many: '{count} вложенных понятий',
				other: '{count} вложенного понятия'
			},
			ids: 'Идентификаторы понятий',
			loading: 'Загрузка понятий…',
			unavailable: 'Понятия из {src} недоступны ({error}); показаны переданные строки.',
			project: 'Проект',
			title: 'Понятия',
			choiceFailed: 'Не удалось прочитать или сохранить выбор ({error}).',
			empty: 'Понятий пока нет.',
			invalidResponse: 'В ответе нет понятий',
			invalidChecked: 'В ответе нет выбранных идентификаторов'
		}
	}
} as const satisfies MessageCatalog;
