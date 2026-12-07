import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ErrorMessage; the `text` prop overrides the title. */
export const NOTIFICATION_ERROR_MESSAGE_MESSAGE = {
	id: 'notification/component/atom/error-message',
	role: {
		title: 'title',
		unknown: 'error',
		retry: 'action',
		retryLabel: 'label'
	},
	text: {
		en: {
			title: 'Error',
			unknown: 'An unknown error occurred',
			retry: 'Retry',
			retryLabel: 'Retry action'
		},
		ru: {
			title: 'Ошибка',
			unknown: 'Произошла неизвестная ошибка',
			retry: 'Повторить',
			retryLabel: 'Повторить действие'
		}
	}
} as const satisfies MessageCatalog;
