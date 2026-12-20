<script lang="ts">
	// Render of index.story.ts: preserves the example's snippets, callbacks or coordinated state.
	let args: RecipeDashboardLayout & {
		collapsibleSidebar?: boolean;
		showSidebarToggle?: boolean;
		variant?: string | number;
	} = $props();
	import type { RecipeDashboardLayout } from '$stylist/dashboard/interface/recipe/dashboard-layout';

	import DashboardLayout from '$stylist/dashboard/component/organism/dashboard-layout/index.svelte';

	const values = $derived<typeof args>({
		collapsibleSidebar: true,
		showSidebarToggle: true,
		variant: 'default',
		...args
	});
</script>

{#snippet preview()}
	<div class="_c1">
		<DashboardLayout
			{...args}
			collapsibleSidebar={values.collapsibleSidebar}
			showSidebarToggle={values.showSidebarToggle}
			variant={values.variant}
		>
			{#snippet header()}
				<div class="_c2">
					<h1 class="_c3">Dashboard Header</h1>
				</div>
			{/snippet}
			{#snippet sidebar()}
				<div class="_c4">
					<div>Navigation Item 1</div>
					<div>Navigation Item 2</div>
					<div>Navigation Item 3</div>
				</div>
			{/snippet}
			{#snippet children()}
				<div class="_c5">
					<h2 class="_c6">Main Content</h2>
					<p>This is the main content area of the dashboard.</p>
				</div>
			{/snippet}
		</DashboardLayout>
	</div>
{/snippet}
{@render preview()}

<style>
	._c1 {
		border-radius: 0.5rem;
		background-color: var(--color-background-secondary);
		padding: 2rem;
	}
	._c2 {
		width: 100%;
	}
	._c3 {
		font-size: 1.25rem;
		line-height: 1.75rem;
		font-weight: 600;
	}
	._c4 {
		padding: 0.5rem;
	}
	._c4 > * + * {
		margin-top: 0.5rem;
	}
	._c5 {
		padding: 1rem;
	}
	._c6 {
		margin-bottom: 0.5rem;
		font-size: 1.125rem;
		line-height: 1.75rem;
		font-weight: 500;
	}
</style>
