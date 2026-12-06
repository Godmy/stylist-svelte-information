import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CanvasImageEditor. */
export const IMAGE_CANVAS_IMAGE_EDITOR_MESSAGE = {
	id: 'image/component/organism/canvas-image-editor',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Canvas image editor'
		},
		ru: {
			label: 'Редактор изображения'
		}
	}
} as const satisfies MessageCatalog;
