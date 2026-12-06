import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MediaThumbnail. */
export const IMAGE_MEDIA_THUMBNAIL_MESSAGE = {
	id: 'image/component/molecule/media-thumbnail',
	role: {
		remove: 'aria-label'
	},
	text: {
		en: {
			remove: 'Remove image'
		},
		ru: {
			remove: 'Удалить изображение'
		}
	}
} as const satisfies MessageCatalog;
