import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import Concept from '$stylist/tree/component/molecule/concept/index.svelte';
import type { ConceptRecord } from '$stylist/tree/type/object/concept-record';

afterEach(cleanup);

const concepts: ConceptRecord[] = [
	{ id: 'liquid', name: { ru: 'Жидкость', en: 'Liquid' } },
	{
		id: 'water',
		parentId: 'liquid',
		name: { ru: 'Вода', en: 'Water' },
		nameProperties: [{ id: 1, text: { ru: 'мокрая' } }],
		definitions: [
			{
				id: 1,
				text: { ru: 'Жидкость' },
				properties: [{ id: 2, text: { ru: 'прозрачная' } }]
			}
		]
	},
	{ id: 'oil', parentId: 'liquid', name: { en: 'Oil' } },
	{ id: 'ice', parentId: 'water', name: { ru: 'Лёд' }, deletedAt: '2026-12-16T00:00:00Z' }
];

describe('Concept', () => {
	it('renders names, definitions and properties in the chosen language', () => {
		const view = render(Concept, { concepts, locale: 'ru', selectedId: 'water' });
		expect(view.getByRole('treeitem', { name: 'Вода' }).getAttribute('aria-selected')).toBe('true');
		expect(view.getByText('мокрая')).toBeTruthy();
		expect(view.getByText('прозрачная')).toBeTruthy();
		expect(view.queryByText('Лёд')).toBeNull();
	});

	it('falls back to another column and marks it', () => {
		const view = render(Concept, { concepts, locale: 'ru', selectedId: 'oil' });
		expect(view.getByText('Oil').getAttribute('lang')).toBe('en');
		expect(view.getByText('en')).toBeTruthy();
	});

	it('follows prev/next among siblings and puts unlinked ones after them', () => {
		const view = render(Concept, {
			locale: 'en',
			concepts: [
				{ id: 'stage', name: { en: 'Stage' } },
				{ id: 'closed', parentId: 'stage', prev: 'test', name: { en: 'Closed' } },
				{ id: 'new', parentId: 'stage', next: 'test', name: { en: 'New' } },
				{ id: 'test', parentId: 'stage', prev: 'new', next: 'closed', name: { en: 'Test' } },
				{ id: 'archive', parentId: 'stage', name: { en: 'Archive' } }
			]
		});
		const labels = view.getAllByRole('treeitem').map((item) => item.getAttribute('aria-label'));
		expect(labels).toEqual(['Stage', 'New', 'Test', 'Closed', 'Archive']);
	});

	it('loads rows from src and keeps the given rows when it fails', async () => {
		const fetch = vi
			.fn()
			.mockResolvedValueOnce(
				new Response(JSON.stringify({ concepts: [{ id: 'db', name: { ru: 'Из базы' } }] }))
			);
		vi.stubGlobal('fetch', fetch);
		const view = render(Concept, { concepts, locale: 'ru', src: '/api/concepts' });
		expect(await view.findByText('Из базы')).toBeTruthy();
		expect(view.queryByRole('treeitem', { name: 'Жидкость' })).toBeNull();
		cleanup();
		fetch.mockResolvedValueOnce(new Response('Not found', { status: 404 }));
		const failed = render(Concept, { concepts, locale: 'ru', src: '/api/concepts' });
		expect(await failed.findByRole('status')).toBeTruthy();
		expect(failed.getByRole('treeitem', { name: 'Жидкость' })).toBeTruthy();
		vi.unstubAllGlobals();
	});

	it('hides definitions and properties on request', () => {
		const view = render(Concept, {
			concepts,
			locale: 'ru',
			selectedId: 'water',
			showDefinitions: false,
			showProperties: false
		});
		expect(view.getByText('Вода')).toBeTruthy();
		expect(view.queryByText('мокрая')).toBeNull();
		expect(view.queryByText('прозрачная')).toBeNull();
	});

	it('checks children of `checkable` and stores the choice of the chosen project', async () => {
		const calls: { url: string; init?: RequestInit }[] = [];
		vi.stubGlobal(
			'fetch',
			vi.fn(async (url: string, init?: RequestInit) => {
				calls.push({ url, init });
				const checked = init?.body ? JSON.parse(String(init.body)).checked : ['water'];
				return new Response(JSON.stringify({ checked }), { status: 200 });
			})
		);
		const oncheck = vi.fn();
		const view = render(Concept, {
			concepts,
			locale: 'ru',
			checkable: 'liquid',
			checkedSrc: '/columns?project={project}',
			projects: [
				{ id: 'a', label: 'A' },
				{ id: 'b', label: 'B' }
			],
			oncheck
		});
		const water = (await view.findByRole('checkbox', { name: 'Вода' })) as HTMLInputElement;
		await vi.waitFor(() => expect(water.checked).toBe(true));
		expect(calls[0].url).toBe('/columns?project=a');
		const oil = view.getByRole('checkbox', { name: 'Oil' }) as HTMLInputElement;
		oil.click();
		await vi.waitFor(() => expect(calls.some((call) => call.init?.method === 'PUT')).toBe(true));
		const put = calls.find((call) => call.init?.method === 'PUT')!;
		expect(JSON.parse(String(put.init!.body))).toEqual({ checked: ['water', 'oil'] });
		expect(oncheck).toHaveBeenCalledWith(['water', 'oil']);
		expect(view.queryByRole('checkbox', { name: 'Жидкость' })).toBeNull();
		vi.unstubAllGlobals();
	});

	it('shows the tree as plain text of ids in plainText mode', () => {
		const view = render(Concept, { concepts, locale: 'ru', plainText: true });
		const text = view.getByLabelText('Concept ids');
		expect(text.tagName).toBe('PRE');
		expect(text.textContent).toBe(['liquid', '├─ water', '└─ oil'].join('\n'));
		expect(view.queryByRole('tree')).toBeNull();
	});
});
