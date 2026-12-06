import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default label of VideoScene; the label prop overrides it. */
export const VIDEO_VIDEO_SCENE_MESSAGE = {
	id: 'video/component/molecule/video-scene',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Video scene'
		},
		ru: {
			label: 'Видео-сцена'
		}
	}
} as const satisfies MessageCatalog;
