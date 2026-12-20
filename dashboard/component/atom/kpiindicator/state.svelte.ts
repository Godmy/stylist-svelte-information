import { ObjectManagerKPIIndicator } from '$stylist/dashboard/class/manager/kpi-indicator';
import { DASHBOARD_KPIINDICATOR_MESSAGE } from '$stylist/dashboard/const/record/kpiindicator-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
import type { RecipeKPIIndicator } from '$stylist/dashboard/interface/recipe/kpi-indicator';

export function createKPIIndicatorState(getProps: () => RecipeKPIIndicator) {
	const props = $derived(getProps());
	const t = useMessage(DASHBOARD_KPIINDICATOR_MESSAGE);
	const label = $derived(props.title ?? '');
	const currentValue = $derived((props as any).currentValue ?? 0);
	const targetValue = $derived((props as any).targetValue ?? 0);
	const unit = $derived((props as any).unit ?? '');
	const status = $derived((props as any).status ?? 'on-track');
	const trend = $derived((props as any).trend ?? 'neutral');
	const trendValue = $derived((props as any).trendValue ?? 0);
	const size = $derived((props as any).size ?? 'md');
	const percentage = $derived(
		ObjectManagerKPIIndicator.resolvePercentage(currentValue, targetValue)
	);
	const statusText = $derived(
		t(status in DASHBOARD_KPIINDICATOR_MESSAGE.text.en ? status : 'on-track')
	);
	const trendIcon = $derived(ObjectManagerKPIIndicator.resolveTrendIconName(trend));
	const restProps = $derived.by(() => {
		const {
			class: _class,
			title: _title,
			currentValue: _currentValue,
			targetValue: _targetValue,
			unit: _unit,
			status: _status,
			trend: _trend,
			trendValue: _trendValue,
			size: _size,
			titleClass: _titleClass,
			valueClass: _valueClass,
			...rest
		} = props;
		return rest;
	});

	const containerClasses = 'kpi-indicator';
	const titleClasses = 'kpi-indicator__title';
	const valueClasses = 'kpi-indicator__value';
	const trendColorClasses = $derived(
		trend === 'up'
			? 'kpi-indicator__trend--positive'
			: trend === 'down'
				? 'kpi-indicator__trend--negative'
				: 'kpi-indicator__trend--neutral'
	);
	const progressTrackClasses = 'kpi-indicator__progress-track';
	const progressFillClasses = $derived(
		`kpi-indicator__progress-fill kpi-indicator__progress-fill--${status}`
	);

	return {
		get label() {
			return label;
		},
		get containerClasses() {
			return containerClasses;
		},
		get titleClasses() {
			return titleClasses;
		},
		get valueClasses() {
			return valueClasses;
		},
		get trendColorClasses() {
			return trendColorClasses;
		},
		get progressTrackClasses() {
			return progressTrackClasses;
		},
		get progressFillClasses() {
			return progressFillClasses;
		},
		get currentValue() {
			return currentValue;
		},
		get targetValue() {
			return targetValue;
		},
		get unit() {
			return unit;
		},
		get status() {
			return status;
		},
		get trend() {
			return trend;
		},
		get trendValue() {
			return trendValue;
		},
		get size() {
			return size;
		},
		get percentage() {
			return percentage;
		},
		get statusText() {
			return statusText;
		},
		get trendIcon() {
			return trendIcon;
		},
		get restProps() {
			return restProps;
		}
	};
}

export default createKPIIndicatorState;
