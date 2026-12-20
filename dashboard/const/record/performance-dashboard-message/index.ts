import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PerformanceDashboard; the title prop overrides the heading. */
export const DASHBOARD_PERFORMANCE_DASHBOARD_MESSAGE = {
	id: 'dashboard/component/organism/performance-dashboard',
	role: {
		title: 'label',
		setRange: 'aria-label',
		trend: 'title',
		good: 'action',
		attention: 'value',
		bar: 'aria-label',
		'1d': 'value',
		'7d': 'value',
		'30d': 'value',
		'90d': 'value',
		'1y': 'value'
	},
	text: {
		en: {
			title: 'Performance Dashboard',
			setRange: 'Set time range to {range}',
			trend: 'Performance Trend',
			good: 'Good',
			attention: 'Needs attention',
			bar: 'Chart bar {index}',
			'1d': '1D',
			'7d': '7D',
			'30d': '30D',
			'90d': '90D',
			'1y': '1Y'
		},
		ru: {
			title: 'Показатели эффективности',
			setRange: 'Показать период: {range}',
			trend: 'Динамика показателей',
			good: 'Хорошо',
			attention: 'Требует внимания',
			bar: 'Столбец {index}',
			'1d': '1 д',
			'7d': '7 д',
			'30d': '30 д',
			'90d': '90 д',
			'1y': '1 г'
		}
	}
} as const satisfies MessageCatalog;
