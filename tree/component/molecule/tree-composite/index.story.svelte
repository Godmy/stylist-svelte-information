<script lang="ts">
	import TreeComposite from '$stylist/tree/component/molecule/tree-composite/index.svelte';
	import Icon from '$stylist/svg/component/atom/icon/index.svelte';
	import type { RecipeTreeComponent } from '$stylist/tree/interface/recipe/tree-component';
	import createTreeStoryState from '$stylist/tree/component/molecule/tree-composite/state.svelte';
	let props: RecipeTreeComponent = $props();
	const state = createTreeStoryState(() => props);
</script>

<section class="c-tree-explorer" aria-label="Explorer">
	<header class="c-tree-explorer__header">
		<div>
			<p class="c-tree-explorer__eyebrow">Explorer</p>
			<h3 class="c-tree-explorer__title">{state.node.label}</h3>
		</div>
		<button type="button" class="c-tree-explorer__action" onclick={state.addSection}>
			<span aria-hidden="true">+</span> Add section
		</button>
	</header>

	<div class="c-tree-explorer__body" role="tree" aria-label={state.node.label}>
		<TreeComposite {...props} node={state.node} controller={state.controller}>
			{#snippet content(node, _depth, selected)}
				{@const status = state.status(node)}
				{@const count = state.count(node)}
				<span class="c-tree-explorer__row" class:c-tree-explorer__row--selected={selected}>
					<Icon name={state.icon(node)} size="sm" class="c-tree-explorer__icon" />
					<span class="c-tree-explorer__label" title={node.label}>{node.label}</span>
					{#if count}<span class="c-tree-explorer__count">{count}</span>{/if}
					{#if status}
						<span class="c-tree-explorer__status c-tree-explorer__status--{status.tone}"
							>{status.label}</span
						>
					{/if}
				</span>
			{/snippet}
		</TreeComposite>
	</div>

	<footer class="c-tree-explorer__footer" role="status">
		{#if state.path.length}
			<span class="c-tree-explorer__path">
				{#each state.path as segment, index (index)}
					{#if index}<span class="c-tree-explorer__separator" aria-hidden="true">/</span>{/if}
					<span>{segment}</span>
				{/each}
			</span>
		{:else}
			<span class="c-tree-explorer__hint">Select a node · arrows move, Enter selects</span>
		{/if}
	</footer>
</section>

<style>
	.c-tree-explorer {
		--tree-explorer-radius: 0.875rem;
		display: flex;
		flex-direction: column;
		width: min(100%, 24rem);
		overflow: hidden;
		border: 1px solid var(--color-border-primary, #e2e8f0);
		border-radius: var(--tree-explorer-radius);
		background: var(--color-background-primary, #fff);
		color: var(--color-text-primary, #0f172a);
		box-shadow:
			0 1px 2px rgb(15 23 42 / 0.04),
			0 12px 32px -12px rgb(15 23 42 / 0.18);
		font-size: 0.875rem;
	}
	.c-tree-explorer__header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		padding: 1rem 1rem 0.75rem;
		border-bottom: 1px solid var(--color-border-secondary, #f1f5f9);
	}
	.c-tree-explorer__eyebrow {
		margin: 0;
		color: var(--color-text-tertiary, #94a3b8);
		font-size: 0.6875rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
	.c-tree-explorer__title {
		margin: 0.125rem 0 0;
		font-size: 1rem;
		font-weight: 650;
	}
	.c-tree-explorer__action {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.375rem 0.625rem;
		border: 1px solid var(--color-border-primary, #e2e8f0);
		border-radius: 0.5rem;
		background: var(--color-background-secondary, #f8fafc);
		color: inherit;
		font: inherit;
		font-size: 0.8125rem;
		font-weight: 550;
		cursor: pointer;
		transition:
			background 120ms ease,
			border-color 120ms ease;
	}
	.c-tree-explorer__action:hover {
		border-color: var(--color-primary-500, #2563eb);
	}
	.c-tree-explorer__action:focus-visible {
		outline: 2px solid var(--color-primary-500, #2563eb);
		outline-offset: 2px;
	}
	.c-tree-explorer__body {
		padding: 0.5rem;
		max-height: 26rem;
		overflow: auto;
	}
	.c-tree-explorer__row {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-width: 0;
	}
	:global(.c-tree-explorer__icon) {
		flex: none;
		color: var(--color-text-tertiary, #94a3b8);
	}
	.c-tree-explorer__row--selected :global(.c-tree-explorer__icon) {
		color: var(--color-primary-500, #2563eb);
	}
	.c-tree-explorer__label {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.c-tree-explorer__row--selected .c-tree-explorer__label {
		font-weight: 600;
	}
	.c-tree-explorer__count {
		flex: none;
		min-width: 1.25rem;
		padding: 0 0.375rem;
		border-radius: 999px;
		background: var(--color-background-tertiary, #f1f5f9);
		color: var(--color-text-secondary, #475569);
		font-size: 0.6875rem;
		font-variant-numeric: tabular-nums;
		line-height: 1.25rem;
		text-align: center;
	}
	.c-tree-explorer__status {
		--tone: var(--color-text-tertiary, #64748b);
		flex: none;
		padding: 0 0.4375rem;
		border-radius: 999px;
		background: color-mix(in srgb, var(--tone) 12%, transparent);
		color: var(--tone);
		font-size: 0.6875rem;
		font-weight: 600;
		line-height: 1.25rem;
	}
	.c-tree-explorer__status--success {
		--tone: var(--color-success-600, #16a34a);
	}
	.c-tree-explorer__status--warning {
		--tone: var(--color-warning-600, #d97706);
	}
	.c-tree-explorer__status--danger {
		--tone: var(--color-danger-600, #dc2626);
	}
	.c-tree-explorer__status--info {
		--tone: var(--color-primary-500, #2563eb);
	}
	.c-tree-explorer__footer {
		padding: 0.625rem 1rem;
		border-top: 1px solid var(--color-border-secondary, #f1f5f9);
		background: var(--color-background-secondary, #f8fafc);
		color: var(--color-text-secondary, #475569);
		font-size: 0.75rem;
	}
	.c-tree-explorer__path {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
	}
	.c-tree-explorer__path > :last-child {
		color: var(--color-text-primary, #0f172a);
		font-weight: 600;
	}
	.c-tree-explorer__separator,
	.c-tree-explorer__hint {
		color: var(--color-text-tertiary, #94a3b8);
	}
</style>
