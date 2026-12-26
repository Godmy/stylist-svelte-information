import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/svelte';
import Harness from '$stylist/localization/test/render/localized-components/harness.svelte';
import Editor from '$stylist/content/component/organism/article-block-editor/index.svelte';
import Reader from '$stylist/content/component/organism/article-reader/index.svelte';
import Concept from '$stylist/dictionary/component/molecule/concept/index.svelte';

beforeEach(() => {
	vi.stubGlobal(
		'ResizeObserver',
		class {
			observe() {}
			disconnect() {}
		}
	);
	vi.stubGlobal('matchMedia', () => ({
		matches: false,
		addEventListener() {},
		removeEventListener() {}
	}));
});
afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

describe('information language switching', () => {
	it('switches editor labels, plurals and confirmation without remounting the document', async () => {
		const confirmRemove = vi.fn(() => false);
		const childProps = {
			value: [
				{ type: 'paragraph', html: 'Owned by the author' },
				{ type: 'paragraph', html: 'Second' }
			],
			confirmRemove
		};
		const view = render(Harness, { locale: 'en', component: Editor, childProps });
		expect(view.getByText('2 paragraphs')).toBeTruthy();
		await fireEvent.click(view.getByLabelText('Delete block'));
		expect(confirmRemove).toHaveBeenLastCalledWith('Delete text (2 paragraphs)?');
		await view.rerender({ locale: 'ru', component: Editor, childProps });
		expect(view.getByText('2 абзаца')).toBeTruthy();
		await fireEvent.click(view.getByLabelText('Удалить блок'));
		expect(confirmRemove).toHaveBeenLastCalledWith('Удалить текст (2 абзаца)?');
		expect(view.getByLabelText('Текст, абзацы разделяются пустой строкой')).toHaveProperty(
			'value',
			'Owned by the author\n\nSecond'
		);
		await view.rerender({
			locale: 'ru',
			component: Editor,
			childProps,
			messages: { 'content/component/organism/article-block-editor#legend': 'Редактор из БД' }
		});
		expect(view.getByText('Редактор из БД')).toBeTruthy();
	});
	it('translates reader navigation and image labels while preserving caller labels and article content', async () => {
		const childProps = {
			contentsAction: () => {},
			linksLabel: 'Caller navigation',
			article: {
				headline: 'Author title',
				lead: '',
				blocks: [
					{
						type: 'photos',
						variant: 'photo',
						photos: [{ src: '/sample.jpg', width: 100, height: 100, alt: 'Author description' }]
					}
				],
				links: [{ href: '/other', label: 'Author link' }]
			}
		};
		const view = render(Harness, { locale: 'en', component: Reader, childProps });
		expect(view.getByLabelText('Open image: Author description')).toBeTruthy();
		await view.rerender({ locale: 'ru', component: Reader, childProps });
		expect(view.getByLabelText('Открыть изображение: Author description')).toBeTruthy();
		expect(view.getByLabelText('Содержание статьи')).toBeTruthy();
		expect(view.getByLabelText('Caller navigation')).toBeTruthy();
		expect(view.getByText('Author title')).toBeTruthy();
	});
	it('uses the provider locale for concept names and controls when no column locale was specified', async () => {
		const childProps = {
			concepts: [{ id: 'one', name: { en: 'Water', ru: 'Вода' } }],
			projects: [{ id: 'demo', label: 'User project' }]
		};
		const view = render(Harness, { locale: 'en', component: Concept, childProps });
		expect(view.getByRole('tree', { name: 'Concepts' })).toBeTruthy();
		expect(view.getByText('Water')).toBeTruthy();
		await view.rerender({ locale: 'ru', component: Concept, childProps });
		expect(view.getByRole('tree', { name: 'Понятия' })).toBeTruthy();
		expect(view.getByText('Вода')).toBeTruthy();
		expect(view.getByText('Проект')).toBeTruthy();
	});
	it('translates malformed-response errors after a locale switch without refetching', async () => {
		const fetch = vi.fn(async () => new Response(JSON.stringify({ invalid: [] })));
		vi.stubGlobal('fetch', fetch);
		const childProps = { concepts: [], src: '/concepts' };
		const view = render(Harness, { locale: 'en', component: Concept, childProps });
		await waitFor(() =>
			expect(view.getByRole('status').textContent).toContain('No concepts in the answer')
		);
		await view.rerender({ locale: 'ru', component: Concept, childProps });
		expect(view.getByRole('status').textContent).toContain('В ответе нет понятий');
		expect(fetch).toHaveBeenCalledTimes(1);
	});
});
