import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CriticalPathTimeline; `critical` is content, overridden by labels.critical. */
export const CHART_CRITICAL_PATH_TIMELINE_MESSAGE = {
	id: 'chart/component/organism/critical-path-timeline',
	role: {
		label: 'aria-label',
		chart: 'aria-label',
		critical: 'value',
		task: 'content'
	},
	text: {
		en: {
			label: 'Critical path timeline',
			chart: 'Work schedule critical path',
			critical: 'Critical path',
			task: '{task}: {start} – {end}'
		},
		ru: {
			label: 'Критический путь',
			chart: 'Критический путь графика работ',
			critical: 'Критический путь',
			task: '{task}: {start} – {end}'
		}
	}
} as const satisfies MessageCatalog;
