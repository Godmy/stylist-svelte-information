import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import ComparisonCard from '$stylist/compare/component/molecule/comparison-card/index.svelte';

afterEach(cleanup);

describe('comparison card', () => {
	it('puts column titles one level below the title and prints labels with values', () => {
		render(ComparisonCard, {
			props: {
				title: 'Before vs after',
				headingLevel: 2,
				columns: [
					{ title: 'Before', tone: 'negative', items: [{ label: 'Load time', value: '5.2s' }] },
					{ title: 'After', tone: 'positive', items: [{ label: 'Load time', value: '1.8s' }] }
				]
			}
		});
		expect(screen.getByRole('heading', { level: 2, name: 'Before vs after' })).toBeTruthy();
		expect(screen.getAllByRole('heading', { level: 3 }).map((node) => node.textContent)).toEqual([
			'Before',
			'After'
		]);
		expect(screen.getAllByRole('listitem')).toHaveLength(2);
		expect(screen.getByText('1.8s')).toBeTruthy();
	});
});
