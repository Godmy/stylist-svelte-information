import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

export const BREADCRUMB_INTERFACE_MESSAGE = {
	id: 'breadcrumb/const/record/interface-message',
	role: { breadcrumb: 'aria-label' },
	text: {
		en: { breadcrumb: 'Breadcrumb' },
		ru: { breadcrumb: 'Навигационная цепочка' }
	}
} as const satisfies MessageCatalog;
