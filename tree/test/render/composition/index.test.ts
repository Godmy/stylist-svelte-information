import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import FlatTree from '$stylist/tree/component/molecule/flat-tree/index.svelte';
import TreeComponent from '$stylist/tree/component/molecule/tree-component/index.svelte';
import TreeComposite from '$stylist/tree/component/molecule/tree-composite/index.svelte';
import TreeViewer from '$stylist/tree/component/molecule/tree-viewer/index.svelte';
import TreeNodeItem from '$stylist/tree/component/molecule/tree-node-item/index.svelte';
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

	it('separates selection, expansion and editing controls', async () => {
		const onSelect = vi.fn();
		const onToggle = vi.fn();
		const node = createRawSnippet(() => ({
			render: () =>
				'<div>Editor <input aria-label="Title" /><button type="button">Save</button></div>'
		}));
		const view = render(FlatTree, {
			nodes: [{ id: 'root', label: 'Root', children: [{ id: 'child', label: 'Child' }] }],
			node,
			onSelect,
			onToggle
		});
		await fireEvent.click(view.getByRole('textbox'));
		await fireEvent.click(view.getByRole('button', { name: 'Save' }));
		await fireEvent.keyDown(view.getByRole('textbox'), { key: 'ArrowRight' });
		expect(onSelect).not.toHaveBeenCalled();
		expect(onToggle).not.toHaveBeenCalled();
		await fireEvent.click(view.getByText('Editor'));
		expect(onSelect).toHaveBeenCalledTimes(1);
		expect(onToggle).not.toHaveBeenCalled();
		await fireEvent.click(view.getByRole('button', { name: 'Expand' }));
		expect(onSelect).toHaveBeenCalledTimes(1);
		expect(onToggle).toHaveBeenCalledTimes(1);
	});

	it('navigates visible nodes and skips disabled nodes', async () => {
		const view = render(FlatTree, {
			nodes: [
				{
					id: 'root',
					label: 'Root',
					children: [
						{ id: 'disabled', label: 'Disabled', disabled: true },
						{ id: 'child', label: 'Child' }
					]
				}
			]
		});
		const root = view.getByRole('treeitem', { name: 'Root' });
		root.focus();
		await fireEvent.keyDown(root, { key: 'ArrowRight' });
		await fireEvent.keyDown(root, { key: 'ArrowDown' });
		const child = view.getByRole('treeitem', { name: 'Child' });
		expect(document.activeElement).toBe(child);
		await fireEvent.keyDown(child, { key: 'Enter' });
		expect(child.getAttribute('aria-selected')).toBe('true');
		await fireEvent.keyDown(child, { key: 'ArrowLeft' });
		expect(document.activeElement).toBe(root);
	});

	it('respects externally controlled selection and expansion', async () => {
		const onExpandedChange = vi.fn();
		const props = {
			nodes: [{ id: 'root', label: 'Root', children: [{ id: 'child', label: 'Child' }] }],
			selectedId: '',
			expandedIds: [] as string[],
			onExpandedChange
		};
		const view = render(FlatTree, props);
		await fireEvent.click(view.getByText('Root'));
		expect(view.getByRole('treeitem').getAttribute('aria-selected')).toBe('false');
		await fireEvent.click(view.getByRole('button', { name: 'Expand' }));
		expect(onExpandedChange).toHaveBeenCalledWith(['root']);
		expect(view.queryByText('Child')).toBeNull();
		await view.rerender({ ...props, selectedId: 'child', expandedIds: ['root'] });
		expect(view.getByRole('treeitem', { name: 'Child' }).getAttribute('aria-selected')).toBe(
			'true'
		);
	});

	it('resolves keyless adapter nodes to original payloads', async () => {
		const child = { desc: 'Child' };
		const onSelect = vi.fn();
		const view = render(TreeViewer, { tree: [{ desc: 'Root', child: [child] }], onSelect });
		await fireEvent.click(view.getByRole('button', { name: 'Expand' }));
		await fireEvent.click(view.getByText('Child'));
		expect(onSelect).toHaveBeenCalledWith({ node: child });
	});

	it('adapts a legacy plain Set and forwards descendant events', async () => {
		const expandedNodes = new Set<string>();
		const onNodeSelect = vi.fn();
		const child = { key: 'child', desc: 'Child' };
		const view = render(TreeNodeItem, {
			node: { key: 'root', desc: 'Root', child: [child] },
			expandedNodes,
			onNodeSelect
		});
		await fireEvent.click(view.getByRole('button', { name: 'Expand' }));
		expect(expandedNodes.has('root')).toBe(true);
		await fireEvent.click(view.getByText('Child'));
		expect(onNodeSelect).toHaveBeenCalledWith(child);
	});
});
