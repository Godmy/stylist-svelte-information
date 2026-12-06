import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of AudioRecordButton; startLabel, stopLabel and saveLabel override them. */
export const AUDIO_AUDIO_RECORD_BUTTON_MESSAGE = {
	id: 'audio/component/atom/audio-record-button',
	role: {
		record: 'action',
		stop: 'action',
		recording: 'action',
		ready: 'value'
	},
	text: {
		en: {
			record: 'Record',
			stop: 'Stop',
			recording: 'Recording',
			ready: 'Audio ready'
		},
		ru: {
			record: 'Записать',
			stop: 'Остановить',
			recording: 'Идёт запись',
			ready: 'Аудио готово'
		}
	}
} as const satisfies MessageCatalog;
