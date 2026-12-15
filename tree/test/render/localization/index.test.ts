import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import TreeComposite from '$stylist/tree/component/molecule/tree-composite/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

const node = { id: 'root', label: 'Грузия', children: [{ id: 'tbilisi', label: 'Тбилиси' }] };

describe('tree localization', () => {
	it('labels the toggle in English without a provider and in Russian inside one', () => {
		const en = render(TreeComposite, { props: { node } });
		expect(en.container.querySelector('button')?.getAttribute('aria-label')).toBe('Expand');
		cleanup();

		const view = render(TreeComposite, { props: { node }, context: ru() });
		expect(view.container.querySelector('button')?.getAttribute('aria-label')).toBe('Развернуть');
	});
});
