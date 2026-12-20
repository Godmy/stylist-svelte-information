import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of DashboardLayout. */
export const DASHBOARD_DASHBOARD_LAYOUT_MESSAGE = {
	id: 'dashboard/component/organism/dashboard-layout',
	role: {
		collapse: 'aria-label',
		expand: 'action',
		openMenu: 'action',
		closeMenu: 'aria-label'
	},
	text: {
		en: {
			collapse: 'Collapse sidebar',
			expand: 'Expand sidebar',
			openMenu: 'Open menu',
			closeMenu: 'Close menu'
		},
		ru: {
			collapse: 'Свернуть боковую панель',
			expand: 'Развернуть боковую панель',
			openMenu: 'Открыть меню',
			closeMenu: 'Закрыть меню'
		}
	}
} as const satisfies MessageCatalog;
