import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of AudioPlayer controls. */
export const AUDIO_AUDIO_PLAYER_MESSAGE = {
	id: 'audio/component/organism/audio-player',
	role: {
		play: 'action',
		pause: 'aria-label',
		mute: 'action',
		unmute: 'aria-label',
		reload: 'aria-label',
		seek: 'aria-label',
		volume: 'aria-label'
	},
	text: {
		en: {
			play: 'Play',
			pause: 'Pause',
			mute: 'Mute',
			unmute: 'Unmute',
			reload: 'Reload audio',
			seek: 'Playback position',
			volume: 'Volume'
		},
		ru: {
			play: 'Воспроизвести',
			pause: 'Пауза',
			mute: 'Выключить звук',
			unmute: 'Включить звук',
			reload: 'Перезагрузить аудио',
			seek: 'Позиция воспроизведения',
			volume: 'Громкость'
		}
	}
} as const satisfies MessageCatalog;
