import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import DashboardLayout from '$stylist/dashboard/component/organism/dashboard-layout/index.svelte';

afterEach(cleanup);

const text = (value: string) => createRawSnippet(() => ({ render: () => `<p>${value}</p>` }));
const parts = { sidebar: text('Nav'), header: text('Header'), children: text('Content') };

describe('DashboardLayout', () => {
	it('gives the header and the content no class of an element hidden on wide screens', () => {
		const { container } = render(DashboardLayout, { props: parts });
		const hidden = ['overlay', 'drawer', 'drawer-toggle'].map(
			(name) => `dashboard-layout__${name}`
		);
		for (const tag of ['header', 'main']) {
			const element = container.querySelector(tag);
			expect(element?.textContent).toBeTruthy();
			expect(hidden.some((name) => element?.classList.contains(name))).toBe(false);
		}
	});

	it('collapses the sidebar and reports it', async () => {
		const onSidebarToggle = vi.fn();
		const { container, getByLabelText } = render(DashboardLayout, {
			props: { ...parts, onSidebarToggle }
		});
		await fireEvent.click(getByLabelText('Collapse sidebar'));
		expect(container.querySelector('.dashboard-layout__sidebar--collapsed')).toBeTruthy();
		expect(onSidebarToggle).toHaveBeenCalledWith(false);
	});

	it('opens the drawer from the menu button and closes it by the overlay', async () => {
		const { container, getByLabelText } = render(DashboardLayout, { props: parts });
		expect(container.querySelector('.dashboard-layout__drawer')).toBeNull();
		await fireEvent.click(getByLabelText('Open menu'));
		expect(container.querySelector('.dashboard-layout__drawer')?.textContent).toContain('Nav');
		await fireEvent.click(container.querySelector('.dashboard-layout__overlay') as Element);
		expect(container.querySelector('.dashboard-layout__drawer')).toBeNull();
	});

	it('applies the density variant to the content', () => {
		const { container } = render(DashboardLayout, { props: { ...parts, variant: 'compact' } });
		expect(container.querySelector('main')?.classList).toContain(
			'dashboard-layout__content--compact'
		);
	});
});
