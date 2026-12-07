import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of VideoPlayer controls. */
export const VIDEO_VIDEO_PLAYER_MESSAGE = {
	id: 'video/component/molecule/video-player',
	role: {
		play: 'action',
		pause: 'aria-label',
		mute: 'action',
		unmute: 'aria-label',
		reload: 'aria-label',
		seek: 'aria-label',
		volume: 'aria-label',
		noCaptions: 'label'
	},
	text: {
		en: {
			play: 'Play',
			pause: 'Pause',
			mute: 'Mute',
			unmute: 'Unmute',
			reload: 'Reload video',
			seek: 'Playback position',
			volume: 'Volume',
			noCaptions: 'No captions available'
		},
		ru: {
			play: 'Воспроизвести',
			pause: 'Пауза',
			mute: 'Выключить звук',
			unmute: 'Включить звук',
			reload: 'Перезагрузить видео',
			seek: 'Позиция воспроизведения',
			volume: 'Громкость',
			noCaptions: 'Субтитров нет'
		}
	}
} as const satisfies MessageCatalog;
