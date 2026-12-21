import { afterEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import Harness from '$stylist/localization/test/render/localized-components/harness.svelte';
import PerformanceDashboard from '$stylist/dashboard/component/organism/performance-dashboard/index.svelte';
import KPIIndicator from '$stylist/dashboard/component/atom/kpiindicator/index.svelte';
import StatsCard from '$stylist/dashboard/component/molecule/stats-card/index.svelte';

afterEach(cleanup);

it('switches headings and period labels while keeping the selected period', async () => {
	const childProps = { metrics: [] };
	const view = render(Harness, { locale: 'en', component: PerformanceDashboard, childProps });
	expect(view.getByText('Performance Dashboard')).toBeTruthy();
	await fireEvent.click(view.getByRole('button', { name: 'Set time range to 30D' }));
	await view.rerender({ locale: 'ru', component: PerformanceDashboard, childProps });
	expect(view.getByText('Показатели эффективности')).toBeTruthy();
	expect(
		view.getByRole('button', { name: 'Показать период: 30 д' }).getAttribute('aria-pressed')
	).toBe('true');
	await view.rerender({
		locale: 'ru',
		messages: { 'dashboard/component/organism/performance-dashboard#title': 'Показатели сайта' },
		component: PerformanceDashboard,
		childProps
	});
	expect(view.getByText('Показатели сайта')).toBeTruthy();
});

it('formats KPI values and percentages using the current locale', async () => {
	const childProps = { title: 'Calls', currentValue: 1234.5, targetValue: 2000, trendValue: 1.5 };
	const view = render(Harness, { locale: 'en', component: KPIIndicator, childProps });
	expect(view.container.textContent).toContain(new Intl.NumberFormat('en').format(1234.5));
	await view.rerender({ locale: 'ru', component: KPIIndicator, childProps });
	expect(view.container.textContent).toContain(new Intl.NumberFormat('ru').format(1234.5));
	expect(view.container.textContent).toContain(
		new Intl.NumberFormat('ru', {
			style: 'percent',
			signDisplay: 'exceptZero',
			maximumFractionDigits: 2
		}).format(0.015)
	);
	expect(view.container.textContent).toContain('Calls');
});

it('formats numeric card values and preserves caller-formatted strings', async () => {
	const view = render(Harness, {
		locale: 'ru',
		component: StatsCard,
		childProps: { text: 'Orders', value: 1234.5 }
	});
	expect(view.container.textContent).toContain(new Intl.NumberFormat('ru').format(1234.5));
	await view.rerender({
		locale: 'en',
		component: StatsCard,
		childProps: { text: 'Orders', value: '1 234 заказов' }
	});
	expect(view.container.textContent).toContain('1 234 заказов');
});
