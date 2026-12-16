import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, within } from '@testing-library/svelte';
import TreeCompositeStory from '$stylist/tree/component/molecule/tree-composite/index.story.svelte';
import story from '$stylist/tree/component/molecule/tree-composite/index.story';

afterEach(cleanup);

describe('tree composite explorer story', () => {
	it('shows counts and statuses at the end of rows', () => {
		const view = render(TreeCompositeStory, story.args);
		const theming = view.getByRole('treeitem', { name: 'Theming' });
		expect(within(theming).getByText('3')).toBeTruthy();
		const beta = view.getByRole('treeitem', { name: 'Dark mode' });
		expect(within(beta).getByText('Beta')).toBeTruthy();
		expect(view.getByRole('treeitem', { name: 'Dialog' }).getAttribute('aria-disabled')).toBe(
			'true'
		);
	});

	it('shows the selected path and keeps it when a section is added', async () => {
		const view = render(TreeCompositeStory, story.args);
		await fireEvent.click(view.getByText('Localization'));
		const status = view.getByRole('status');
		expect(status.textContent?.replace(/\s*\/\s*/g, ' / ').trim()).toBe(
			'Stylist guide / Theming / Localization'
		);
		await fireEvent.click(view.getByRole('button', { name: /Add section/ }));
		expect(view.getByRole('treeitem', { name: 'New section 1' })).toBeTruthy();
		expect(view.getByRole('treeitem', { name: 'Localization' }).getAttribute('aria-selected')).toBe(
			'true'
		);
	});

	it('renders every preset', () => {
		for (const preset of Object.values(story.presets)) {
			const view = render(TreeCompositeStory, { ...story.args, ...preset });
			expect(view.getAllByRole('treeitem').length).toBeGreaterThan(0);
			cleanup();
		}
	});
});
