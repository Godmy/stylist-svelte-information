import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of TreeComponent. */
export const TREE_TREE_COMPONENT_MESSAGE = {
	id: 'tree/component/molecule/tree-component',
	role: {
		expand: 'action',
		collapse: 'aria-label'
	},
	text: {
		en: {
			expand: 'Expand',
			collapse: 'Collapse'
		},
		ru: {
			expand: 'Развернуть',
			collapse: 'Свернуть'
		}
	}
} as const satisfies MessageCatalog;
