import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/svelte';
import DatabaseExplorer from '$stylist/table/component/template/database-explorer/index.svelte';

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

it('switches the example tables and shows their rows', async () => {
	const view = render(DatabaseExplorer);
	expect(view.getByText('Interface')).toBeTruthy();
	await fireEvent.click(view.getByRole('button', { name: /locale/ }));
	expect(view.getByText('English')).toBeTruthy();
	expect(view.queryByText('Interface')).toBeNull();
});

it('shows an API error without presenting the offline example as database data', async () => {
	vi.stubGlobal(
		'fetch',
		vi.fn().mockResolvedValue(new Response('', { status: 403, statusText: 'Forbidden' }))
	);
	const view = render(DatabaseExplorer, { props: { src: '/api/database' } });
	await waitFor(() => expect(view.getByRole('alert').textContent).toContain('403'));
	expect(view.queryByText('Interface')).toBeNull();
});

it('reads a snapshot and reports the server row limit', async () => {
	vi.stubGlobal(
		'fetch',
		vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					tables: [
						{
							name: 'actual',
							rowCount: 900,
							hasSoftDelete: false,
							schema: [{ key: 'name', header: 'name', cell: 'text' }],
							rows: [{ name: 'Live row' }]
						}
					]
				})
			)
		)
	);
	const view = render(DatabaseExplorer, { props: { src: '/api/database' } });
	await waitFor(() => expect(view.getByText('Live row')).toBeTruthy());
	expect(view.getByRole('status').textContent).toContain('900');
});
