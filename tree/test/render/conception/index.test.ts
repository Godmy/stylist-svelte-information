import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/svelte';
import Conception from '$stylist/tree/component/page/conception/index.svelte';
import type { ConceptionSource } from '$stylist/tree/type/object/conception-source';

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

const sources: ConceptionSource[] = [
	{
		id: 'concept',
		title: 'Translation · concept',
		concepts: [{ id: 'liquid', name: { en: 'Liquid' } }]
	},
	{
		id: 'taxonomy',
		title: 'Coordination · taxonomy',
		table: 'taxonomy',
		concepts: [{ id: 'stylist', name: { en: 'stylist' } }]
	}
];

describe('Conception', () => {
	it('counts the tables in a badge and switches between them with tabs', async () => {
		const onSourceChange = vi.fn();
		const view = render(Conception, { sources, locale: 'en', onSourceChange });
		expect(view.getByLabelText('2 tables to view').textContent?.trim()).toBe('2');
		expect(view.queryByRole('combobox')).toBeNull();
		expect(view.queryByRole('navigation')).toBeNull();
		expect(view.getByRole('treeitem', { name: 'Liquid' })).toBeTruthy();
		await fireEvent.click(view.getByRole('tab', { name: 'Coordination · taxonomy' }));
		expect(
			view.getByRole('tab', { name: 'Coordination · taxonomy' }).getAttribute('aria-selected')
		).toBe('true');
		expect(view.getByRole('treeitem', { name: 'stylist' })).toBeTruthy();
		expect(view.queryByRole('treeitem', { name: 'Liquid' })).toBeNull();
		expect(onSourceChange).toHaveBeenLastCalledWith('taxonomy');
		await fireEvent.click(view.getByRole('tab', { name: 'Translation · concept' }));
		expect(view.getByRole('treeitem', { name: 'Liquid' })).toBeTruthy();
	});

	it('starts on the given page and shows the tree as text', async () => {
		const view = render(Conception, { sources, source: 'taxonomy', locale: 'en' });
		expect(
			view.getByRole('tab', { name: 'Coordination · taxonomy' }).getAttribute('aria-selected')
		).toBe('true');
		expect(view.getByRole('group', { name: 'Table settings' })).toBeTruthy();
		await fireEvent.click(view.getByLabelText('As text'));
		expect(view.container.querySelector('pre')?.textContent).toContain('stylist');
	});

	it('loads the tables from src', async () => {
		const fetch = vi.fn().mockResolvedValue(
			new Response(JSON.stringify({ sources: [sources[1]] }), {
				headers: { 'content-type': 'application/json' }
			})
		);
		vi.stubGlobal('fetch', fetch);
		const view = render(Conception, { sources, src: '/api/conception', locale: 'en' });
		await waitFor(() => expect(view.getByRole('treeitem', { name: 'stylist' })).toBeTruthy());
		expect(fetch.mock.calls[0][0]).toBe('/api/conception');
		expect(view.getAllByRole('tab')).toHaveLength(1);
	});
});
