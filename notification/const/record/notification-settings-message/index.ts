import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of NotificationSettings. */
export const NOTIFICATION_NOTIFICATION_SETTINGS_MESSAGE = {
	id: 'notification/component/molecule/notification-settings',
	role: {
		heading: 'title',
		description: 'hint',
		type: 'value',
		email: 'value',
		push: 'value',
		sms: 'value',
		inApp: 'value',
		autosave: 'content'
	},
	text: {
		en: {
			heading: 'Notification Settings',
			description: 'Manage how and when you receive notifications.',
			type: 'Notification Type',
			email: 'Email',
			push: 'Push',
			sms: 'SMS',
			inApp: 'In-App',
			autosave: 'Changes to notification preferences are saved automatically'
		},
		ru: {
			heading: 'Настройки уведомлений',
			description: 'Выберите, как и когда получать уведомления.',
			type: 'Тип уведомления',
			email: 'Почта',
			push: 'Push',
			sms: 'SMS',
			inApp: 'В приложении',
			autosave: 'Изменения настроек уведомлений сохраняются автоматически'
		}
	}
} as const satisfies MessageCatalog;
