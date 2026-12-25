import { cleanup, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Counter from '$stylist/notification/component/molecule/counter/index.svelte';
import NotificationCenter from '$stylist/notification/component/organism/notification-center/index.svelte';

afterEach(cleanup);

describe('Counter', () => {
	it('renders one numeric Badge and forwards span attributes', () => {
		const view = render(Counter, { count: 4, class: 'inbox', 'aria-label': 'Unread' });
		const badge = view.container.querySelector('span.counter.inbox');
		expect(badge?.classList.contains('c-typography-badge--numeric')).toBe(true);
		expect(badge?.classList.contains('c-typography-badge--primary')).toBe(true);
		expect(badge?.getAttribute('aria-label')).toBe('Unread');
		expect(badge?.hasAttribute('numeric')).toBe(false);
		expect(badge?.hasAttribute('count')).toBe(false);
		expect(badge?.textContent).toBe('4');
	});

	it('only abbreviates above the limit and responds to count, max and showZero', async () => {
		const view = render(Counter, { count: 99 });
		expect(view.container.textContent).toBe('99');
		await view.rerender({ count: 100 });
		expect(view.container.textContent).toBe('99+');
		await view.rerender({ max: 10 });
		expect(view.container.textContent).toBe('10+');
		await view.rerender({ count: 0 });
		expect(view.container.textContent).toBe('0');
		await view.rerender({ showZero: false });
		expect(view.container.querySelector('.counter')).toBeNull();
		await view.rerender({ count: 1 });
		expect(view.container.textContent).toBe('1');
	});

	it('uses a small red badge for unread notifications and hides it when all are read', async () => {
		const item = { id: '1', title: 'Message' };
		const view = render(NotificationCenter, { notifications: [item] });
		const header = view.container.querySelector('.notification-center__header')!;
		const badge = header.querySelector('.counter');
		expect(badge?.textContent).toBe('1');
		expect(badge?.classList.contains('c-typography-badge--danger')).toBe(true);
		expect(badge?.classList.contains('c-typography-badge--size-sm')).toBe(true);
		await view.rerender({ notifications: [{ ...item, read: true }] });
		expect(header.querySelector('.counter')).toBeNull();
	});
});
