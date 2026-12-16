<script lang="ts">
	import type { RecipeDatabaseExplorer } from '$stylist/table/interface/recipe/database-explorer';
	import createDatabaseExplorerState from '$stylist/table/component/template/database-explorer/state.svelte';
	import TableListPanel from '$stylist/table/component/organism/table-list-panel/index.svelte';
	import DataTableShell from '$stylist/table/component/organism/data-table-shell/index.svelte';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { DATABASE_EXPLORER_MESSAGE } from '$stylist/table/const/record/database-explorer-message';
	let props: RecipeDatabaseExplorer = $props();
	const state = createDatabaseExplorerState(() => props);
	const t = useMessage(DATABASE_EXPLORER_MESSAGE);
</script>

<section class="c-database-explorer {props.class ?? ''}" aria-busy={state.loading}>
	<h2>{props.title ?? t('title')}</h2>
	{#if state.loading}
		<p role="status">{t('loading')}</p>
	{:else if state.error}
		<p role="alert">{state.error}</p>
	{:else}
		<div class="c-database-explorer__body">
			<aside>
				<TableListPanel
					items={state.items}
					selectedName={state.current?.name ?? null}
					onSelect={state.select}
					groups={props.groups}
				/>
			</aside>
			<div class="c-database-explorer__table">
				{#if state.current}
					{#key state.current.name}
						<DataTableShell
							data={state.current.rows}
							schema={state.current.schema}
							title={state.current.name}
							showColumnManager
							columnManagerToggle
						/>
					{/key}
					{#if state.current.rowCount > state.current.rows.length}
						<p role="status">
							{t('loaded', { loaded: state.current.rows.length, total: state.current.rowCount })}
						</p>
					{/if}
				{:else}
					<p>{t('empty')}</p>
				{/if}
			</div>
		</div>
	{/if}
</section>

<style>
	.c-database-explorer {
		display: grid;
		gap: 1rem;
		min-width: 0;
	}
	h2 {
		margin: 0;
		font-size: 1.25rem;
	}
	.c-database-explorer__body {
		display: grid;
		grid-template-columns: minmax(14rem, 18rem) minmax(0, 1fr);
		gap: 1rem;
	}
	.c-database-explorer__table {
		min-width: 0;
	}
	@media (max-width: 700px) {
		.c-database-explorer__body {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
