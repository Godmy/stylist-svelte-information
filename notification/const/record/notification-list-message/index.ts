import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of NotificationList. */
export const NOTIFICATION_NOTIFICATION_LIST_MESSAGE = {
	id: 'notification/component/organism/notification-list',
	role: {
		dismiss: 'aria-label',
		empty: 'empty'
	},
	text: {
		en: {
			dismiss: 'Dismiss notification',
			empty: 'No notifications yet.'
		},
		ru: {
			dismiss: 'Скрыть уведомление',
			empty: 'Уведомлений пока нет.'
		}
	}
} as const satisfies MessageCatalog;
