import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default texts of AudioVisualizer; the alt, title and author props override them. */
export const AUDIO_AUDIO_VISUALIZER_MESSAGE = {
	id: 'audio/component/atom/audio-visualizer',
	role: {
		alt: 'aria-label',
		title: 'hint',
		author: 'value'
	},
	text: {
		en: {
			alt: 'Audio Visualization',
			title: 'Audio Track',
			author: 'Unknown Artist'
		},
		ru: {
			alt: 'Визуализация аудио',
			title: 'Аудиотрек',
			author: 'Неизвестный исполнитель'
		}
	}
} as const satisfies MessageCatalog;
