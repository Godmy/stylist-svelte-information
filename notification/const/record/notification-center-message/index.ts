import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of NotificationCenter. */
export const NOTIFICATION_NOTIFICATION_CENTER_MESSAGE = {
	id: 'notification/component/organism/notification-center',
	role: {
		heading: 'title',
		markAllRead: 'action',
		clearAll: 'action',
		empty: 'empty',
		loadMore: 'action'
	},
	text: {
		en: {
			heading: 'Notification Center',
			markAllRead: 'Mark all read',
			clearAll: 'Clear all',
			empty: 'No notifications yet.',
			loadMore: 'Load more'
		},
		ru: {
			heading: 'Центр уведомлений',
			markAllRead: 'Отметить все прочитанными',
			clearAll: 'Очистить все',
			empty: 'Уведомлений пока нет.',
			loadMore: 'Загрузить ещё'
		}
	}
} as const satisfies MessageCatalog;
