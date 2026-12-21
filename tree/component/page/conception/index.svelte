<script lang="ts">
	import type { RecipeConception } from '$stylist/tree/interface/recipe/conception';
	import Concept from '$stylist/tree/component/molecule/concept/index.svelte';
	import Pagination from '$stylist/pager/component/organism/pagination/index.svelte';
	import createConceptionState from '$stylist/tree/component/page/conception/state.svelte';
	import { TREE_CONCEPTION_MESSAGE } from '$stylist/tree/const/record/conception-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	const t = useMessage(TREE_CONCEPTION_MESSAGE);
	let {
		sources,
		src,
		source,
		onSourceChange,
		heading,
		locale,
		fallbackLocales,
		showIds,
		showDefinitions,
		showProperties,
		plainText,
		class: className = '',
		...rest
	}: RecipeConception = $props();
	const state = createConceptionState(() => ({
		sources,
		src,
		source,
		onSourceChange,
		showIds,
		showDefinitions,
		showProperties,
		plainText
	}));
</script>

<section {...rest} class="c-conception {className}">
	<header class="c-conception__header">
		<h1 class="c-conception__heading">{heading ?? t('title')}</h1>
		<div class="c-conception__toolbar" role="toolbar" aria-label={t('toolbar')}>
			<label class="c-conception__source">
				<span>{t('source')}</span>
				<select
					value={state.current?.id ?? ''}
					disabled={state.sources.length < 2}
					onchange={(event) => state.choose(event.currentTarget.value)}
				>
					{#each state.sources as item (item.id)}
						<option value={item.id}>{item.title}</option>
					{/each}
				</select>
			</label>
			{#if state.sources.length > 1}
				<Pagination
					class="c-conception__pager"
					currentPage={state.page}
					totalPages={state.sources.length}
					showFirstLast={false}
					maxVisible={7}
					size="sm"
					onPageChange={(page) => state.goTo(page)}
				/>
			{/if}
			{#if state.sources.length}
				<span class="c-conception__page" role="status">
					{t('page', { page: state.page, total: state.sources.length })}
				</span>
			{/if}
			<span class="c-conception__switches">
				<label><input type="checkbox" bind:checked={state.showIds} />{t('ids')}</label>
				<label>
					<input type="checkbox" bind:checked={state.showDefinitions} disabled={state.plainText} />
					{t('definitions')}
				</label>
				<label>
					<input type="checkbox" bind:checked={state.showProperties} disabled={state.plainText} />
					{t('properties')}
				</label>
				<label><input type="checkbox" bind:checked={state.plainText} />{t('text')}</label>
			</span>
		</div>
		{#if state.current?.database || state.current?.table}
			<p class="c-conception__origin">
				{#if state.current.database}<span>{state.current.database}</span>{/if}
				{#if state.current.table}<code>{state.current.table}</code>{/if}
			</p>
		{/if}
	</header>

	{#if src && (state.loading || state.error)}
		<p class="c-conception__status" role="status">
			{state.loading ? t('loading') : t('unavailable', { src, error: state.error })}
		</p>
	{/if}

	{#if state.current}
		{#key state.current.id}
			<Concept
				class="c-conception__tree"
				src={state.current.src}
				concepts={state.current.concepts}
				{locale}
				{fallbackLocales}
				showIds={state.showIds}
				showDefinitions={state.showDefinitions}
				showProperties={state.showProperties}
				plainText={state.plainText}
				aria-label={state.current.title}
			/>
		{/key}
	{:else if !state.loading}
		<p class="c-conception__empty">{t('empty')}</p>
	{/if}
</section>

<style>
	.c-conception {
		display: flex;
		flex-direction: column;
		min-height: 100%;
		color: var(--color-text-primary, inherit);
	}

	.c-conception__header {
		position: sticky;
		top: 0;
		z-index: 1;
		display: grid;
		gap: 0.5rem;
		padding: 1rem 1rem 0.75rem;
		border-bottom: 1px solid var(--color-border-primary, #d8dbe3);
		background: var(--color-background-primary, #fff);
	}

	.c-conception__heading {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 700;
		letter-spacing: -0.015em;
	}

	.c-conception__toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1rem;
		font-size: 0.925rem;
	}

	.c-conception__source,
	.c-conception__switches label {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--color-text-secondary, #6b7280);
	}

	.c-conception__source select {
		font: inherit;
		color: var(--color-text-primary, inherit);
	}

	.c-conception__page {
		color: var(--color-text-secondary, #6b7280);
		font-variant-numeric: tabular-nums;
	}

	.c-conception__switches {
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0.25rem 0.9rem;
		margin-left: auto;
	}

	.c-conception__switches input {
		margin: 0;
		accent-color: var(--color-primary-600, #4f46e5);
	}

	.c-conception__origin {
		display: flex;
		gap: 0.5rem;
		margin: 0;
		color: var(--color-text-secondary, #6b7280);
		font-size: 0.8rem;
	}

	.c-conception__status,
	.c-conception__empty {
		margin: 0.75rem 1rem;
		color: var(--color-text-secondary, #6b7280);
		font-size: 0.85rem;
	}

	.c-conception__empty {
		margin: 2rem 1rem;
		text-align: center;
	}
</style>
