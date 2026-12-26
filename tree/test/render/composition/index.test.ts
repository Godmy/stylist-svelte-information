import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import TreeComponent from '$stylist/tree/component/molecule/tree-component/index.svelte';
import TreeComposite from '$stylist/tree/component/molecule/tree-composite/index.svelte';
import createTreeState from '$stylist/tree/function/state/tree/state.svelte';

afterEach(cleanup);

describe('shared tree composition', () => {
	it('keeps identity across component replacement and adding children', async () => {
		const node = { id: 'doc', label: 'Document' };
		const controller = createTreeState(() => ({ nodes: [node] }));
		const leaf = render(TreeComponent, { node, controller });
		await fireEvent.click(leaf.getByText('Document'));
		expect(controller.selectedId).toBe('doc');
		leaf.unmount();
		const view = render(TreeComposite, { node, controller });
		expect(view.getByRole('treeitem').getAttribute('aria-selected')).toBe('true');
		await view.rerender({
			node: { ...node, children: [{ id: 'section', label: 'Section' }] },
			controller
		});
		await fireEvent.click(view.getByRole('button', { name: 'Expand' }));
		expect(view.getByRole('treeitem', { name: 'Document' }).getAttribute('aria-selected')).toBe(
			'true'
		);
		expect(view.getByRole('treeitem', { name: 'Section' })).toBeTruthy();
	});
});
