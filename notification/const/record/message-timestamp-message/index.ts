import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MessageTimestamp: joins a relative day or a date with the time. */
export const NOTIFICATION_MESSAGE_TIMESTAMP_MESSAGE = {
	id: 'notification/component/atom/message-timestamp',
	role: {
		dateTime: 'value'
	},
	text: {
		en: {
			dateTime: '{date}, {time}'
		},
		ru: {
			dateTime: '{date}, {time}'
		}
	}
} as const satisfies MessageCatalog;
