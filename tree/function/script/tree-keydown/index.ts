import type { TreeNode } from '$stylist/tree/type/object/tree-node';
import type { ContractTreeController } from '$stylist/tree/interface/contract/tree-controller';
import { isTreeInteraction } from '$stylist/tree/function/check/tree-interaction';

export function handleTreeKeydown(
	event: KeyboardEvent,
	node: TreeNode,
	controller: ContractTreeController
): void {
	if (isTreeInteraction(event) || node.disabled) return;
	const current = event.currentTarget as HTMLElement;
	if (
		event.target !== current &&
		(event.target as Element).closest('[role="treeitem"]') !== current
	)
		return;
	const root = current.closest('[role="tree"]');
	const items = Array.from(
		root?.querySelectorAll<HTMLElement>('[role="treeitem"]:not([aria-disabled="true"])') ?? [
			current
		]
	);
	const index = items.indexOf(current);
	let target: HTMLElement | undefined;
	switch (event.key) {
		case 'ArrowDown':
			target = items[index + 1];
			break;
		case 'ArrowUp':
			target = items[index - 1];
			break;
		case 'Home':
			target = items[0];
			break;
		case 'End':
			target = items.at(-1);
			break;
		case 'ArrowRight':
			if (node.children?.length && !controller.isOpen(node)) controller.toggle(node, true);
			else
				target =
					current.querySelector<HTMLElement>('[role="group"] [role="treeitem"]') ?? undefined;
			break;
		case 'ArrowLeft':
			if (node.children?.length && controller.isOpen(node)) controller.toggle(node, false);
			else target = current.parentElement?.closest<HTMLElement>('[role="treeitem"]') ?? undefined;
			break;
		case 'Enter':
		case ' ':
			controller.select(node);
			break;
		default:
			return;
	}
	event.preventDefault();
	event.stopPropagation();
	if (target?.getAttribute('aria-disabled') !== 'true') target?.focus();
}
