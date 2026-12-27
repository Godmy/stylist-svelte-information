import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ListTextNumber from '$stylist/list/component/molecule/list-text-number/index.svelte';

afterEach(cleanup);
const items = [
	{ id: 'a/one', text: 'one', number: 0, title: 'Full address of one' },
	{ id: 'a/two', text: 'two' }
];

describe('ListTextNumber', () => {
	it('shows the title count, zero numbers and the active row, and reports ids', async () => {
		const onSelect = vi.fn();
		const onAdd = vi.fn();
		const onDragStart = vi.fn();
		const view = render(ListTextNumber, {
			items,
			title: 'Entities',
			activeId: 'a/two',
			draggable: true,
			onSelect,
			onAdd,
			onDragStart
		});
		expect(view.container.querySelector('.c-title-number')?.textContent).toContain('2');
		const [one, two] = view.getAllByRole('button');
		expect(one.title).toBe('Full address of one');
		expect(one.querySelector('.number')?.textContent).toBe('0');
		expect(two.querySelector('.number')).toBeNull();
		expect(two.classList.contains('is-active')).toBe(true);
		await fireEvent.click(one);
		await fireEvent.dblClick(one);
		await fireEvent.dragStart(two);
		expect(onSelect).toHaveBeenCalledWith('a/one');
		expect(onAdd).toHaveBeenCalledWith('a/one');
		expect(onDragStart).toHaveBeenCalledWith('a/two', expect.anything());
	});

	it('shows titled sections and the text of an empty list', async () => {
		const view = render(ListTextNumber, {
			groups: [{ title: 'atom', items }],
			emptyText: 'Nothing'
		});
		expect(view.getByRole('region', { name: 'atom' })).toBeTruthy();
		await view.rerender({ groups: [] });
		expect(view.getByText('Nothing')).toBeTruthy();
		await view.rerender({ groups: undefined, items: [] });
		expect(view.getByText('Nothing')).toBeTruthy();
		expect(view.container.querySelector('.c-title-number')).toBeNull();
	});
});
