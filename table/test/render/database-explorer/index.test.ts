import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/svelte';
import DatabaseExplorer from '$stylist/table/component/template/database-explorer/index.svelte';
import story from '$stylist/table/component/page/database-tables/index.story';

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

it('switches from empty Stalin to Localization without duplicating the preset database parameter', async () => {
	const databases = [
		{ id: 'localization', title: 'Localization' },
		{ id: 'stalin', title: 'Stalin' }
	];
	const fetch = vi.fn(async (url: string) => {
		const databaseId = new URL(url, 'http://localhost').searchParams.get('database');
		const tables =
			databaseId === 'localization'
				? [
						{
							name: 'concept_nodes',
							rowCount: 1,
							hasSoftDelete: false,
							schema: [{ key: 'id', header: 'id', cell: 'text' }],
							rows: [{ id: '9223372036854775807' }]
						}
					]
				: [];
		return Response.json({ databases, databaseId, tables });
	});
	vi.stubGlobal('fetch', fetch);
	const view = render(story.component, { props: story.presets.Stalin });
	await fireEvent.click(await view.findByRole('button', { name: 'Choose a database' }));
	await fireEvent.click(view.getByRole('button', { name: /Localization/ }));
	expect(await view.findByText('9223372036854775807')).toBeTruthy();
	expect(fetch).toHaveBeenLastCalledWith(story.presets.Localization.src, expect.anything());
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

it('switches the database through the panel icon and requests its tables', async () => {
	const snapshot = (databaseId: string, name: string) =>
		new Response(
			JSON.stringify({
				databases: [
					{ id: 'translation', title: 'Translation' },
					{ id: 'hackathon', title: 'Hackathon' }
				],
				databaseId,
				tables: [
					{
						name,
						rowCount: 1,
						hasSoftDelete: false,
						schema: [{ key: 'name', header: 'name', cell: 'text' }],
						rows: [{ name: `${name} row` }]
					}
				]
			})
		);
	const fetch = vi
		.fn()
		.mockImplementation((url: string) =>
			Promise.resolve(
				url.includes('database=hackathon')
					? snapshot('hackathon', 'team')
					: snapshot('translation', 'locale')
			)
		);
	vi.stubGlobal('fetch', fetch);
	const view = render(DatabaseExplorer, { props: { src: '/api/database' } });
	await waitFor(() => expect(view.getByText('locale row')).toBeTruthy());
	await fireEvent.click(view.getByRole('button', { name: 'Choose a database' }));
	await fireEvent.click(view.getByRole('button', { name: /Hackathon/ }));
	await waitFor(() => expect(view.getByText('team row')).toBeTruthy());
	expect(fetch).toHaveBeenLastCalledWith('/api/database?database=hackathon', expect.anything());
});
