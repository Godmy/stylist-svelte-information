import { afterEach, describe, expect, it } from 'vitest';
import type { RecipeComparisonTable } from '$stylist/compare/interface/recipe/comparison-table';
import { cleanup, render, screen } from '@testing-library/svelte';
import ComparisonTable from '$stylist/compare/component/molecule/comparison-table/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const props: RecipeComparisonTable = {
	features: [
		{ id: 'pool', name: 'Pool' },
		{ id: 'price', name: 'Price' }
	],
	products: [
		{ id: 'a', name: 'Hotel A', features: { pool: true, price: 90 } },
		{ id: 'b', name: 'Hotel B', features: { pool: false } }
	]
};

describe('compare localization', () => {
	it('translates the feature column and the marks', () => {
		render(ComparisonTable, {
			props,
			context: new Map([
				[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]
			])
		});
		expect(screen.getByRole('columnheader', { name: 'Возможности' })).toBeTruthy();
		expect(screen.getByRole('img', { name: 'Есть' })).toBeTruthy();
		expect(screen.getByRole('img', { name: 'Нет' })).toBeTruthy();
	});

	it('keeps the featureColumnLabel prop and English without a provider', () => {
		render(ComparisonTable, { props: { ...props, featureColumnLabel: 'Hotel facts' } });
		expect(screen.getByRole('columnheader', { name: 'Hotel facts' })).toBeTruthy();
		expect(screen.getByRole('img', { name: 'Included' })).toBeTruthy();
		expect(screen.getByRole('cell', { name: '90' })).toBeTruthy();
	});
});
