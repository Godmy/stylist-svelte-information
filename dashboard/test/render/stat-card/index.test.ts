import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import StatCard from '$stylist/dashboard/component/organism/stat-card/index.svelte';

afterEach(cleanup);

describe('StatCard', () => {
	it('draws the icon instead of its name', () => {
		const { container } = render(StatCard, {
			props: { text: 'Total', value: '1', icon: 'package' }
		});
		expect(container.querySelector('.stat-card__icon .icon-wrap')).toBeTruthy();
		expect(container.textContent).not.toContain('package');
	});

	it('leaves no placeholder in the class without a class prop', () => {
		const { container } = render(StatCard, { props: { text: 'Total', value: '1' } });
		expect(container.querySelector('.c-stat-card')?.className).not.toContain('undefined');
	});
});
