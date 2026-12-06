import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Alert. */
export const NOTIFICATION_ALERT_MESSAGE = {
	id: 'notification/component/atom/alert',
	role: {
		close: 'aria-label'
	},
	text: {
		en: {
			close: 'Close alert'
		},
		ru: {
			close: 'Закрыть уведомление'
		}
	}
} as const satisfies MessageCatalog;
