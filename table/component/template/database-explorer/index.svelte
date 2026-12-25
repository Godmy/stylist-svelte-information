<script lang="ts">
	import PageHeader from '$stylist/header/component/molecule/page-header/index.svelte';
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

<section
	class="c-database-explorer {props.class ?? ''}"
	class:c-database-explorer--fill={props.fill}
	aria-busy={state.loading}
>
	{#if props.showTitle !== false}<PageHeader
			title={props.title ?? t('title')}
			level={2}
			sticky={false}
			class="c-database-explorer__header"
		/>{/if}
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
					databases={state.databases}
					databaseId={state.databaseId}
					onDatabaseSelect={state.selectDatabase}
				/>
			</aside>
			<div class="c-database-explorer__table">
				{#if state.current}
					{#key state.current.name}
						<DataTableShell
							data={state.current.rows}
							schema={state.current.schema}
							title={state.current.name}
							defaultPageSize={props.pageSize ?? 50}
							showColumnManager
							columnManagerToggle
							fill={props.fill}
							class="c-database-explorer__shell"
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
	.c-database-explorer :global(.c-database-explorer__header) {
		--page-header-inset: 0;
	}
	.c-database-explorer__body {
		display: grid;
		grid-template-columns: minmax(14rem, 18rem) minmax(0, 1fr);
		gap: 1rem;
	}
	.c-database-explorer__table {
		min-width: 0;
	}
	.c-database-explorer--fill {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		height: 100dvh;
		min-height: 0;
		padding: 1rem;
		overflow: hidden;
	}
	.c-database-explorer--fill .c-database-explorer__body {
		flex: 1;
		min-height: 0;
	}
	.c-database-explorer--fill aside {
		min-height: 0;
	}
	.c-database-explorer--fill .c-database-explorer__table {
		display: flex;
		flex-direction: column;
		min-height: 0;
	}
	.c-database-explorer--fill :global(.c-database-explorer__shell) {
		flex: 1;
		min-height: 0;
	}
	.c-database-explorer--fill .c-database-explorer__table > p {
		flex-shrink: 0;
		margin: 0.5rem 0 0;
	}
	@media (max-width: 700px) {
		.c-database-explorer__body {
			grid-template-columns: minmax(0, 1fr);
		}
		.c-database-explorer--fill .c-database-explorer__body {
			grid-template-rows: minmax(8rem, 30%) minmax(0, 1fr);
		}
	}
</style>
