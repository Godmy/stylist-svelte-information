/** Editors and actions inside a node retain their native behavior. */
export function isTreeInteraction(event: Event): boolean {
	return (
		event.target instanceof Element &&
		!!event.target.closest(
			'button, a, input, textarea, select, summary, [contenteditable]:not([contenteditable="false"]), [data-tree-interactive], [role="button"], [role="textbox"], [role="combobox"]'
		)
	);
}
