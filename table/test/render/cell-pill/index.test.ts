import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import CellPill from '$stylist/table/component/atom/cell-pill/index.svelte';

afterEach(cleanup);

describe('CellPill', () => {
	it('shows the value in a badge of the given tone', () => {
		const { container } = render(CellPill, { props: { value: 'Active', variant: 'success' } });
		const badge = container.querySelector('td .c-typography-badge--success');
		expect(badge?.textContent?.trim()).toBe('Active');
	});

	it('leaves the cell empty without a value', () => {
		const { container } = render(CellPill, { props: { value: null } });
		expect(container.querySelector('td')).not.toBeNull();
		expect(container.querySelector('.c-typography-badge')).toBeNull();
	});
});
