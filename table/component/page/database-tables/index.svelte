<script lang="ts">
	import type { RecipeDatabaseTables } from '$stylist/table/interface/recipe/database-tables';
	import DatabaseExplorer from '$stylist/table/component/template/database-explorer/index.svelte';
	let {
		src = '/api/database',
		showTitle = false,
		fill = true,
		...rest
	}: RecipeDatabaseTables = $props();
</script>

<DatabaseExplorer {src} {showTitle} {fill} {...rest} />
