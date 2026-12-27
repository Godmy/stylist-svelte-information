import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Breadcrumbs from '$stylist/breadcrumb/component/molecule/breadcrumbs/index.svelte';

afterEach(cleanup);

describe('Breadcrumbs', () => {
	it('shows the trail of the active crumb and reports navigation', async () => {
		const onNavigate = vi.fn();
		const view = render(Breadcrumbs, {
			crumbs: [
				{ id: 'home', label: 'Home', href: '/' },
				{ id: 'list', label: 'List', href: '/list', parentId: 'home' },
				{ id: 'other', label: 'Other', href: '/other', parentId: 'home' }
			],
			activeId: 'list',
			onNavigate
		});
		expect(view.getByRole('navigation', { name: 'Breadcrumb' })).toBeTruthy();
		expect(view.queryByText('Other')).toBeNull();
		expect(view.getByText('List').getAttribute('aria-current')).toBe('page');
		await fireEvent.click(view.getByRole('link', { name: 'Home' }));
		expect(onNavigate).toHaveBeenCalledWith('home');
	});
});
