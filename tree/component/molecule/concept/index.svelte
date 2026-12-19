<script lang="ts">
	import type { RecipeConcept } from '$stylist/tree/interface/recipe/concept';
	import type { TreeNode } from '$stylist/tree/type/object/tree-node';
	import Icon from '$stylist/svg/component/atom/icon/index.svelte';
	import TreeComposite from '$stylist/tree/component/molecule/tree-composite/index.svelte';
	import createConceptState from '$stylist/tree/component/molecule/concept/state.svelte';
	import { TREE_CONCEPT_MESSAGE } from '$stylist/tree/const/record/concept-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	const t = useMessage(TREE_CONCEPT_MESSAGE);
	let {
		concepts,
		src,
		nodes,
		locale,
		fallbackLocales,
		showDefinitions = true,
		showProperties = true,
		showIds = false,
		plainText = false,
		checkable,
		checked,
		oncheck,
		checkedSrc,
		projects,
		project,
		selectedId,
		expandedIds,
		onExpandedChange,
		onSelect,
		onToggle,
		node: nodeContent,
		class: className = '',
		...rest
	}: RecipeConcept = $props();
	const state = createConceptState(() => ({
		concepts,
		src,
		nodes,
		locale,
		fallbackLocales,
		checkable,
		checked,
		oncheck,
		checkedSrc,
		projects,
		project,
		selectedId,
		expandedIds,
		onExpandedChange,
		onSelect,
		onToggle
	}));
</script>

{#snippet conceptContent(item: TreeNode, depth: number, selected: boolean)}
	{@const record = state.record(item.id)}
	{@const name = state.text(record?.name)}
	{@const branch = !!item.children?.length}
	{@const below = state.descendants(item.id)}
	<div
		class="c-concept__entry c-concept__entry--level-{Math.min(depth, 2)}"
		class:c-concept__entry--selected={selected}
	>
		<div class="c-concept__head">
			{#if state.isCheckable(item.id)}
				<input
					type="checkbox"
					class="c-concept__check"
					aria-label={name?.text ?? item.id}
					checked={state.isChecked(item.id)}
					disabled={state.saving || state.isLastChecked(item.id)}
					onclick={(event) => event.stopPropagation()}
					onkeydown={(event) => event.stopPropagation()}
					onchange={(event) => state.check(item.id, event.currentTarget.checked)}
				/>
			{/if}
			<span class="c-concept__icon" class:c-concept__icon--branch={branch} aria-hidden="true">
				<Icon
					name={branch ? (state.controller.isOpen(item) ? 'folder-open' : 'folder') : 'file-text'}
					size={depth === 0 ? 'md' : 'sm'}
				/>
			</span>
			<span class="c-concept__name" lang={name?.locale}>{name?.text ?? item.id}</span>
			{#if name && name.locale !== state.locale}
				<span
					class="c-concept__fallback"
					title={t('fallback', { locale: state.locale, fallback: name.locale })}>{name.locale}</span
				>
			{/if}
			{#if showIds}<code class="c-concept__id">{item.id}</code>{/if}
			{#if showProperties}
				{#each record?.nameProperties ?? [] as property (property.id)}
					{@const value = state.text(property.text)}
					{#if value}<span class="c-concept__chip" lang={value.locale}>{value.text}</span>{/if}
				{/each}
			{/if}
			{#if below}
				<span class="c-concept__count" title={t('nested', { count: below })}>{below}</span>
			{/if}
		</div>
		{#if showDefinitions && record?.definitions?.length}
			<ol class="c-concept__definitions">
				{#each record.definitions as definition (definition.id)}
					{@const value = state.text(definition.text)}
					{#if value}
						<li class="c-concept__definition">
							<span lang={value.locale}>{value.text}</span>
							{#if showProperties}
								{#each definition.properties ?? [] as property (property.id)}
									{@const chip = state.text(property.text)}
									{#if chip}
										<span class="c-concept__chip c-concept__chip--definition" lang={chip.locale}
											>{chip.text}</span
										>
									{/if}
								{/each}
							{/if}
						</li>
					{/if}
				{/each}
			</ol>
		{/if}
	</div>
{/snippet}

{#if plainText}
	<div {...rest}>
		<pre
			class="c-concept c-concept__text {className}"
			aria-label={rest['aria-label'] ?? t('ids')}>{state.idsText}</pre>
	</div>
	{#if src && (state.loading || state.error)}
		<p class="c-concept__status" role="status">
			{state.loading ? t('loading') : t('unavailable', { src, error: state.error })}
		</p>
	{/if}
{:else}
	{#if projects?.length}
		<label class="c-concept__project">
			<span>{t('project')}</span>
			<select bind:value={state.project}>
				{#each projects as option (option.id)}
					<option value={option.id}>{option.label}</option>
				{/each}
			</select>
		</label>
	{/if}

	<div
		{...rest}
		class="c-concept {className}"
		role="tree"
		aria-label={rest['aria-label'] ?? t('title')}
	>
		{#each state.nodes as item (item.id)}
			<TreeComposite
				node={item}
				controller={state.controller}
				content={nodeContent ?? (state.hasConcepts ? conceptContent : undefined)}
			/>
		{/each}
		{#if src && (state.loading || state.error)}
			<p class="c-concept__status" role="status">
				{state.loading ? t('loading') : t('unavailable', { src, error: state.error })}
			</p>
		{/if}
		{#if state.checkedError}
			<p class="c-concept__status" role="alert">
				{t('choiceFailed', { error: state.checkedError })}
			</p>
		{/if}
		{#if state.hasConcepts && state.nodes.length === 0}
			<p class="c-concept__empty">{t('empty')}</p>
		{/if}
	</div>
{/if}

<style>
	.c-concept__project {
		display: flex;
		padding: 0.75rem 1rem 0;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
		font-size: 0.925rem;
		color: var(--color-text-secondary, inherit);
	}

	.c-concept__project select {
		font: inherit;
		color: var(--color-text-primary, inherit);
	}

	.c-concept__check {
		width: 1.05rem;
		height: 1.05rem;
		margin: 0;
		accent-color: var(--c-concept-accent);
		cursor: pointer;
	}

	.c-concept {
		--c-concept-accent: var(--color-primary-600, #4f46e5);
		--c-concept-accent-soft: color-mix(in srgb, var(--c-concept-accent) 12%, transparent);
		--c-concept-line: var(--color-border-primary, #d8dbe3);
		--c-concept-guide: color-mix(in srgb, var(--c-concept-line) 80%, var(--c-concept-accent));
		padding: 0.75rem 1rem 1.25rem;
		color: var(--color-text-primary, inherit);
		font-size: 1rem;
		line-height: 1.5;
	}

	/* Tree shell (TreeComposite): nesting guides instead of depth padding, catalog-like rows. */
	.c-concept :global(.c-tree-node__row) {
		align-items: flex-start;
		gap: 0.15rem;
		margin: 1px 0;
		padding: 0 0.5rem 0 0 !important;
		border-radius: 0.5rem;
		transition: background-color 120ms;
	}
	.c-concept :global(.c-tree-node__row:hover) {
		background: var(--color-background-secondary, #f4f5f8);
	}
	.c-concept :global(.c-tree-node__row--selected),
	.c-concept :global(.c-tree-node__row--selected:hover) {
		background: var(--c-concept-accent-soft);
		box-shadow: inset 3px 0 0 var(--c-concept-accent);
		color: inherit;
	}
	.c-concept :global(.c-tree-node__toggle),
	.c-concept :global(.c-tree-node__spacer) {
		display: inline-flex;
		flex: 0 0 1.75rem;
		align-items: center;
		justify-content: center;
		width: 1.75rem;
		height: 2.5rem;
		border-radius: 0.4rem;
		color: var(--color-text-secondary, #6b7280);
		font-size: 0.85rem;
	}
	.c-concept :global(.c-tree-node__toggle:hover) {
		color: var(--c-concept-accent);
	}
	.c-concept :global([role='group']) {
		position: relative;
		margin-left: 0.875rem;
		padding-left: 0.85rem;
		border-left: 1px dashed var(--c-concept-guide);
	}
	.c-concept :global([role='group'] > .c-tree-node) {
		position: relative;
	}
	.c-concept :global([role='group'] > .c-tree-node::before) {
		content: '';
		position: absolute;
		top: 1.25rem;
		left: -0.85rem;
		width: 0.7rem;
		border-top: 1px dashed var(--c-concept-guide);
	}

	.c-concept__entry {
		display: grid;
		gap: 0.3rem;
		min-width: 0;
		padding: 0.45rem 0 0.55rem;
	}

	.c-concept__head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 0.55rem;
		min-height: 1.6rem;
	}

	.c-concept__icon {
		display: inline-flex;
		color: var(--color-text-secondary, #6b7280);
	}
	.c-concept__icon :global(*) {
		color: inherit;
	}
	.c-concept__icon--branch {
		color: #d79b28;
	}

	.c-concept__name {
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: -0.005em;
		overflow-wrap: anywhere;
	}
	.c-concept__entry--level-0 .c-concept__name {
		font-size: 1.35rem;
		font-weight: 700;
		letter-spacing: -0.015em;
	}
	.c-concept__entry--level-1 .c-concept__name {
		font-size: 1.15rem;
		font-weight: 650;
	}
	.c-concept__entry--level-0 {
		padding-bottom: 0.75rem;
	}
	.c-concept__entry--level-0 .c-concept__definitions {
		font-size: 1rem;
	}
	.c-concept__entry--selected .c-concept__name {
		color: var(--c-concept-accent);
	}

	.c-concept__fallback,
	.c-concept__chip,
	.c-concept__count {
		display: inline-flex;
		align-items: center;
		max-width: 100%;
		padding: 0.1rem 0.6rem;
		border-radius: 999px;
		font-size: 0.8rem;
		line-height: 1.5;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.c-concept__fallback {
		border: 1px dashed var(--c-concept-line);
		color: var(--color-text-secondary, #6b7280);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}
	.c-concept__chip {
		background: var(--c-concept-accent-soft);
		color: var(--c-concept-accent);
		font-weight: 600;
	}
	.c-concept__chip--definition {
		border: 1px solid var(--c-concept-line);
		background: transparent;
		color: var(--color-text-secondary, #6b7280);
		font-weight: 400;
	}
	.c-concept__count {
		background: var(--color-background-secondary, #f0f1f5);
		color: var(--color-text-secondary, #6b7280);
		font-variant-numeric: tabular-nums;
	}

	.c-concept__text {
		margin: 0;
		overflow-x: auto;
		font-family: var(--font-family-mono, ui-monospace, SFMono-Regular, Consolas, monospace);
		font-size: 0.875rem;
		line-height: 1.45;
		white-space: pre;
		tab-size: 2;
	}

	.c-concept__id {
		font-size: 0.7rem;
		color: var(--color-text-secondary, #6b7280);
	}

	.c-concept__definitions {
		display: grid;
		gap: 0.15rem;
		margin: 0;
		padding-left: 2.9rem;
		color: var(--color-text-secondary, #6b7280);
		font-size: 0.925rem;
		line-height: 1.55;
	}
	.c-concept__definitions:has(> li:only-child) {
		list-style: none;
		padding-left: 1.75rem;
	}
	.c-concept__definition::marker {
		color: color-mix(in srgb, var(--color-text-secondary, #6b7280) 70%, transparent);
	}
	.c-concept__definition > span:first-child {
		margin-right: 0.375rem;
	}

	.c-concept__status {
		margin: 0 0 0.25rem;
		padding: 0.25rem 0.5rem;
		color: var(--color-text-secondary, #6b7280);
		font-size: 0.75rem;
	}

	.c-concept__empty {
		margin: 2rem 0;
		color: var(--color-text-secondary, #6b7280);
		text-align: center;
	}
</style>
