import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of NotificationBadge. */
export const NOTIFICATION_NOTIFICATION_BADGE_MESSAGE = {
	id: 'notification/component/atom/notification-badge',
	role: {
		count: 'aria-label'
	},
	text: {
		en: {
			count: {
				one: '{count} notification',
				other: '{count} notifications'
			}
		},
		ru: {
			count: {
				one: '{count} уведомление',
				few: '{count} уведомления',
				many: '{count} уведомлений',
				other: '{count} уведомления'
			}
		}
	}
} as const satisfies MessageCatalog;
