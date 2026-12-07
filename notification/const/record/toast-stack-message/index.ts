import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ToastStack; the `dismissAllLabel` prop overrides `dismissAll`. */
export const NOTIFICATION_TOAST_STACK_MESSAGE = {
	id: 'notification/component/molecule/toast-stack',
	role: {
		dismissAll: 'label',
		dismiss: 'action'
	},
	text: {
		en: {
			dismissAll: 'Dismiss all',
			dismiss: 'Dismiss toast'
		},
		ru: {
			dismissAll: 'Скрыть все',
			dismiss: 'Скрыть уведомление'
		}
	}
} as const satisfies MessageCatalog;
