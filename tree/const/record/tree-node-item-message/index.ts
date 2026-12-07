import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of TreeNodeItem. */
export const TREE_TREE_NODE_ITEM_MESSAGE = {
	id: 'tree/component/molecule/tree-node-item',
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
