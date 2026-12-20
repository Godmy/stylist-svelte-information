import type { TokenTrend } from '$stylist/dashboard/type/alias/trend';
import type { TokenIconName } from '$stylist/svg/type/alias/icon-name';

export class ObjectManagerKPIIndicator {
	static resolvePercentage(currentValue: number, targetValue: number): number {
		if (targetValue === 0) {
			return 0;
		}

		return Math.round((currentValue / targetValue) * 100);
	}

	static resolveProgressWidth(percentage: number): string {
		return `${Math.min(percentage, 100)}%`;
	}

	static resolveTrendIconName(trend: TokenTrend): TokenIconName {
		switch (trend) {
			case 'up':
				return 'trending-up';
			case 'down':
				return 'trending-down';
			case 'neutral':
			default:
				return 'minus';
		}
	}
}
