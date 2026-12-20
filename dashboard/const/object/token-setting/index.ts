import type { Token } from '$stylist/token/type/object/token';
import { PERFORMANCE_MONITOR_STATUS } from '$stylist/dashboard/const/array/performance-monitor-status';
import { TOKEN_KPI } from '$stylist/dashboard/const/array/kpi';
import { TOKEN_PERFORMANCE_BARS } from '$stylist/dashboard/const/array/performance-bars';
import { TOKEN_TREND } from '$stylist/dashboard/const/array/trend';

export const TOKEN_DASHBOARD_SETTING = [
	{ key: 'kpi', label: 'Kpi', domain: 'dashboard', controlKind: 'radio', values: TOKEN_KPI },
	{
		key: 'performance-bars',
		label: 'Performance Bars',
		domain: 'dashboard',
		controlKind: 'radio',
		values: TOKEN_PERFORMANCE_BARS
	},
	{
		key: 'performance-monitor-status',
		label: 'Performance Monitor Status',
		domain: 'dashboard',
		controlKind: 'radio',
		values: PERFORMANCE_MONITOR_STATUS
	},
	{ key: 'trend', label: 'Trend', domain: 'dashboard', controlKind: 'radio', values: TOKEN_TREND }
] satisfies readonly Token[];
