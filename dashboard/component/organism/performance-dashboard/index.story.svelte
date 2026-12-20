<script lang="ts">
	// Render of index.story.ts: metric icon components are not structured-cloneable.
	// Render of index.story.ts: metric icon components are not structured-cloneable.
	import PerformanceDashboard from '$stylist/dashboard/component/organism/performance-dashboard/index.svelte';
	import Icon from '$stylist/svg/component/atom/icon/index.svelte';
	import type { RecipePerformanceDashboard } from '$stylist/dashboard/interface/recipe/performance-dashboard';
	let args: RecipePerformanceDashboard = $props();
	const metrics = $derived(args.metrics.map((metric) => ({ ...metric, icon: Icon })));
</script>

<PerformanceDashboard {...args} {metrics} />
