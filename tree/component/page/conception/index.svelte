<script lang="ts">
	import PageHeader from '$stylist/header/component/molecule/page-header/index.svelte';
	import type { RecipeConception } from '$stylist/tree/interface/recipe/conception';
	import Concept from '$stylist/tree/component/molecule/concept/index.svelte';
	import Tabs from '$stylist/tab/component/molecule/tabs/index.svelte';
	import Tab from '$stylist/tab/component/atom/tab/index.svelte';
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

{#snippet tabs()}
	<Tabs
		role="tablist"
		aria-label={t('tabs')}
		selectedId={state.current?.id}
		onValueChange={(id) => state.choose(id)}
	>
		{#each state.sources as item (item.id)}
			<Tab id={item.id}>{item.title}</Tab>
		{/each}
	</Tabs>
{/snippet}

<section {...rest} class="c-conception {className}">
	<PageHeader
		title={heading ?? t('title')}
		count={state.sources.length}
		countLabel={t('count', { count: state.sources.length })}
		tabs={state.current ? tabs : undefined}
	>
		{#snippet settings()}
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
		{/snippet}
	</PageHeader>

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

	.c-conception__body {
		flex: 1 0 auto;
	}

	.c-conception__settings {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 0.9rem;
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
