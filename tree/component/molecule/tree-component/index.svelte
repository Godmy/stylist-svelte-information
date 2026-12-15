<script lang="ts">
	import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
	import createTreeNodeState from '$stylist/tree/function/state/tree-node/state.svelte';
	let props: RecipeTreeComponent = $props();
	const state = createTreeNodeState(() => props);
	const expandable = $derived(!!props.branches && !!props.node.children?.length);
</script>

<div
	class="c-tree-node {props.class ?? ''}"
	role="treeitem"
	aria-label={props.node.label}
	aria-level={(props.depth ?? 0) + 1}
	aria-selected={state.selected}
	aria-expanded={expandable ? state.expanded : undefined}
	aria-disabled={props.node.disabled || undefined}
	tabindex={!props.node.disabled && state.controller.focusedId === props.node.id ? 0 : -1}
	onkeydown={state.keydown}
	onfocus={state.focus}
>
	<div
		class="c-tree-node__row"
		class:c-tree-node__row--selected={state.selected}
		class:c-tree-node__row--disabled={props.node.disabled}
		style:padding-left="{0.5 + (props.depth ?? 0) * 0.75}rem"
		onclick={state.click}
		role="presentation"
	>
		{#if expandable}
			<button
				type="button"
				class="c-tree-node__toggle"
				disabled={props.node.disabled}
				aria-label={state.toggleLabel}
				onclick={state.toggle}>{state.expanded ? '▾' : '▸'}</button
			>
		{:else}<span class="c-tree-node__spacer" aria-hidden="true"></span>{/if}
		<div class="c-tree-node__content">
			{#if props.children}{@render props.children()}
			{:else if props.content}{@render props.content(props.node, props.depth ?? 0, state.selected)}
			{:else}{props.node.label}{/if}
		</div>
	</div>
	{#if expandable && state.expanded && props.branches}
		<div role="group">{@render props.branches()}</div>
	{/if}
</div>

<style>
	.c-tree-node {
		min-width: 0;
		color: var(--color-text-primary, inherit);
	}
	.c-tree-node__row {
		display: flex;
		align-items: flex-start;
		gap: 0.35rem;
		padding-block: 0.35rem;
		padding-right: 0.5rem;
		border-radius: 0.375rem;
		cursor: pointer;
	}
	.c-tree-node__row:hover,
	.c-tree-node__row--selected {
		background: var(--color-background-secondary, #eef2f6);
	}
	.c-tree-node__row--selected {
		color: var(--color-primary-500, #2563eb);
	}
	.c-tree-node__row--disabled {
		opacity: 0.55;
		cursor: not-allowed;
	}
	.c-tree-node:focus-visible {
		outline: none;
	}
	.c-tree-node:focus-visible > .c-tree-node__row {
		outline: 2px solid var(--color-primary-500, #2563eb);
		outline-offset: -2px;
	}
	.c-tree-node__toggle,
	.c-tree-node__spacer {
		flex: 0 0 1rem;
		width: 1rem;
	}
	.c-tree-node__toggle {
		padding: 0;
		border: 0;
		background: transparent;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
	.c-tree-node__content {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
	}
</style>
