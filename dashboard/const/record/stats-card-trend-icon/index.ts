import type { TOKEN_TREND } from '$stylist/dashboard/const/array/trend';
import type { TokenIconName } from '$stylist/svg/type/alias/icon-name';

export const STATS_CARD_TREND_ICON: Record<(typeof TOKEN_TREND)[number], TokenIconName> = {
	up: 'arrow-up',
	down: 'arrow-down',
	neutral: 'minus'
} as const;
