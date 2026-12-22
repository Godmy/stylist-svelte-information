<script lang="ts">
	import type { RecipeConception } from '$stylist/tree/interface/recipe/conception';
	import Concept from '$stylist/tree/component/molecule/concept/index.svelte';
	import Badge from '$stylist/typography/component/atom/badge/index.svelte';
	import Tabs from '$stylist/dialog/component/molecule/tabs/index.svelte';
	import Tab from '$stylist/dialog/component/atom/tab/index.svelte';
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
		<div class="c-conception__count">
			<Badge
				label={String(state.sources.length)}
				title={t('count', { count: state.sources.length })}
				aria-label={t('count', { count: state.sources.length })}
			/>
		</div>
		<div class="c-conception__title">
			<h1 class="c-conception__heading">{heading ?? t('title')}</h1>
			<div class="c-conception__settings" role="group" aria-label={t('settings')}>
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
			</div>
		</div>
		{#if state.current}
			<Tabs
				class="c-conception__tabs"
				role="tablist"
				aria-label={t('tabs')}
				selectedId={state.current.id}
				onValueChange={(id) => state.choose(id)}
			>
				{#each state.sources as item (item.id)}
					<Tab id={item.id}>{item.title}</Tab>
				{/each}
			</Tabs>
		{/if}
	</header>

	{#if src && (state.loading || state.error)}
		<p class="c-conception__status" role="status">
			{state.loading ? t('loading') : t('unavailable', { src, error: state.error })}
		</p>
	{/if}

	<div class="c-conception__body">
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
	</div>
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
		gap: 0.25rem;
		padding: 0.75rem 1rem 0;
		border-bottom: 1px solid var(--color-border-primary, #d8dbe3);
		background: var(--color-background-primary, #fff);
	}

	.c-conception__count {
		display: flex;
		justify-content: flex-end;
	}

	.c-conception__heading {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 700;
		letter-spacing: -0.015em;
	}

	.c-conception__header :global(.c-conception__tabs) {
		margin-bottom: -1px;
	}

	.c-conception__body {
		flex: 1 0 auto;
	}

	.c-conception__title {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1.5rem;
	}

	.c-conception__settings {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 0.9rem;
		font-size: 0.875rem;
	}

	.c-conception__settings label {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--color-text-secondary, #6b7280);
		cursor: pointer;
	}

	.c-conception__settings input {
		margin: 0;
		accent-color: var(--color-primary-600, #4f46e5);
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
