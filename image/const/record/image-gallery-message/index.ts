import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ImageGallery: navigation and fallback alt texts. */
export const IMAGE_IMAGE_GALLERY_MESSAGE = {
	id: 'image/component/organism/image-gallery',
	role: {
		previous: 'aria-label',
		next: 'aria-label',
		close: 'aria-label',
		image: 'value',
		fullscreen: 'value',
		thumbnail: 'aria-label'
	},
	text: {
		en: {
			previous: 'Previous image',
			next: 'Next image',
			close: 'Close fullscreen',
			image: 'Gallery image {index}',
			fullscreen: 'Fullscreen image {index}',
			thumbnail: 'Thumbnail {index}'
		},
		ru: {
			previous: 'Предыдущее изображение',
			next: 'Следующее изображение',
			close: 'Закрыть полноэкранный режим',
			image: 'Изображение галереи {index}',
			fullscreen: 'Изображение {index} на весь экран',
			thumbnail: 'Миниатюра {index}'
		}
	}
} as const satisfies MessageCatalog;
