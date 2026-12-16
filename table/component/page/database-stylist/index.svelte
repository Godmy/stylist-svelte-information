<script lang="ts">
	import type { RecipeDatabaseStylist } from '$stylist/table/interface/recipe/database-stylist';
	import DatabaseExplorer from '$stylist/table/component/template/database-explorer/index.svelte';
	let {
		src = '/api/database',
		title = 'Stylist database',
		...rest
	}: RecipeDatabaseStylist = $props();
</script>

<DatabaseExplorer {src} {title} {...rest} />
