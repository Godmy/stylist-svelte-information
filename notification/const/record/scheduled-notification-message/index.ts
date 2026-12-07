import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ScheduledNotification, recurrence labels included. */
export const NOTIFICATION_SCHEDULED_NOTIFICATION_MESSAGE = {
	id: 'notification/component/organism/scheduled-notification',
	role: {
		heading: 'title',
		edit: 'aria-label',
		delete: 'aria-label',
		empty: 'empty',
		daily: 'value',
		weekly: 'value',
		monthly: 'value',
		once: 'value'
	},
	text: {
		en: {
			heading: 'Scheduled Notifications',
			edit: 'Edit notification',
			delete: 'Delete notification',
			empty: 'No scheduled notifications.',
			daily: 'Daily',
			weekly: 'Weekly',
			monthly: 'Monthly',
			once: 'One-time'
		},
		ru: {
			heading: 'Запланированные уведомления',
			edit: 'Изменить уведомление',
			delete: 'Удалить уведомление',
			empty: 'Запланированных уведомлений нет.',
			daily: 'Ежедневно',
			weekly: 'Еженедельно',
			monthly: 'Ежемесячно',
			once: 'Однократно'
		}
	}
} as const satisfies MessageCatalog;
