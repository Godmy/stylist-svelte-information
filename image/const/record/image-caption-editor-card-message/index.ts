import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ImageCaptionEditorCard; the *Label props override them. */
export const IMAGE_IMAGE_CAPTION_EDITOR_CARD_MESSAGE = {
	id: 'image/component/organism/image-caption-editor-card',
	role: {
		field: 'aria-label',
		save: 'action',
		cancel: 'action',
		reset: 'action'
	},
	text: {
		en: {
			field: 'Caption',
			save: 'Save',
			cancel: 'Cancel',
			reset: 'Restore original'
		},
		ru: {
			field: 'Подпись',
			save: 'Сохранить',
			cancel: 'Отменить',
			reset: 'Вернуть исходную'
		}
	}
} as const satisfies MessageCatalog;
