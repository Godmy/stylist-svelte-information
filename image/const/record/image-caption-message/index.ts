import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default alt of ImageCaption; the imageAlt prop overrides it. */
export const IMAGE_IMAGE_CAPTION_MESSAGE = {
	id: 'image/component/atom/image-caption',
	role: {
		alt: 'aria-label'
	},
	text: {
		en: {
			alt: 'Image'
		},
		ru: {
			alt: 'Изображение'
		}
	}
} as const satisfies MessageCatalog;
