<script lang="ts">
	import type { RecipeDashboardLayout } from '$stylist/dashboard/interface/recipe/dashboard-layout';

	import Icon from '$stylist/svg/component/atom/icon/index.svelte';

	import Button from '$stylist/button/component/atom/button/index.svelte';

	import createDashboardLayoutState from '$stylist/dashboard/component/organism/dashboard-layout/state.svelte';

	import { DASHBOARD_DASHBOARD_LAYOUT_MESSAGE } from '$stylist/dashboard/const/record/dashboard-layout-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let props: RecipeDashboardLayout = $props();

	const state = createDashboardLayoutState(() => props);
	const t = useMessage(DASHBOARD_DASHBOARD_LAYOUT_MESSAGE);
</script>

<div class={`c-dashboard-layout ${props.class ?? ''}`} {...state.restProps}>
	{#if props.sidebar}
		<aside
			class={`dashboard-layout__sidebar ${state.sidebarWidthClass} ${props.sidebarClass ?? ''}`}
		>
			{#if state.collapsibleSidebar && state.showSidebarToggle}
				<div class="dashboard-layout__sidebar-toggle">
					<Button
						variant="ghost"
						size="sm"
						onclick={state.toggleSidebar}
						aria-label={state.isSidebarOpen ? t('collapse') : t('expand')}
					>
						<Icon name={state.isSidebarOpen ? 'x' : 'menu'} size="sm" />
					</Button>
				</div>
			{/if}
			<div class="dashboard-layout__sidebar-content">
				{@render props.sidebar()}
			</div>
		</aside>
	{/if}

	<!-- Narrow screens: the sidebar opens as a drawer over the content -->
	{#if props.sidebar && state.isDrawerOpen}
		<div
			class="dashboard-layout__overlay"
			onclick={state.toggleDrawer}
			role="button"
			tabindex={0}
			aria-label={t('closeMenu')}
			onkeydown={(e: KeyboardEvent) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					state.toggleDrawer();
				}
			}}
		></div>
		<aside class="dashboard-layout__drawer">
			<div class="dashboard-layout__sidebar-toggle">
				<Button variant="ghost" size="sm" onclick={state.toggleDrawer} aria-label={t('closeMenu')}>
					<Icon name="x" size="md" />
				</Button>
			</div>
			<div class="dashboard-layout__sidebar-content">
				{@render props.sidebar()}
			</div>
		</aside>
	{/if}

	<div class="dashboard-layout__main">
		{#if state.showSidebarToggle && props.sidebar}
			<div class="dashboard-layout__drawer-toggle">
				<Button variant="secondary" onclick={state.toggleDrawer} aria-label={t('openMenu')}>
					<Icon name="menu" size="md" />
				</Button>
			</div>
		{/if}

		{#if props.header}
			<header class={`dashboard-layout__header ${props.headerClass ?? ''}`}>
				{@render props.header()}
			</header>
		{/if}

		<main class={`dashboard-layout__content ${state.variantClasses} ${props.contentClass ?? ''}`}>
			{#if props.children}{@render props.children()}{/if}
		</main>

		{#if props.footer}
			<footer class={`dashboard-layout__footer ${props.footerClass ?? ''}`}>
				{@render props.footer()}
			</footer>
		{/if}
	</div>
</div>

<style>
	.c-dashboard-layout {
		display: flex;
		min-height: 100%;
		background-color: var(--color-background-primary);
		color: var(--color-text-primary);
	}

	.dashboard-layout__sidebar {
		display: none;
		flex-shrink: 0;
		flex-direction: column;
		overflow: hidden;
		border-right: 1px solid var(--color-border-primary);
		transition: width 150ms ease;
	}

	.dashboard-layout__sidebar--open {
		width: 16rem;
	}

	.dashboard-layout__sidebar--collapsed {
		width: 4rem;
	}

	.dashboard-layout__sidebar-toggle {
		display: flex;
		justify-content: flex-end;
		padding: 1rem;
	}

	.dashboard-layout__sidebar--collapsed .dashboard-layout__sidebar-toggle {
		justify-content: center;
		padding-inline: 0;
	}

	.dashboard-layout__sidebar-content {
		flex: 1 1 0%;
		overflow-y: auto;
		padding-block: 1rem;
	}

	.dashboard-layout__overlay {
		position: fixed;
		inset: 0;
		z-index: 40;
		background-color: var(--color-overlay-primary, rgb(0 0 0 / 0.5));
	}

	.dashboard-layout__drawer {
		position: fixed;
		inset-block: 0;
		left: 0;
		z-index: 50;
		display: flex;
		width: 16rem;
		max-width: 85vw;
		flex-direction: column;
		background-color: var(--color-background-primary);
		box-shadow:
			0 10px 15px -3px rgb(0 0 0 / 0.1),
			0 4px 6px -4px rgb(0 0 0 / 0.1);
	}

	.dashboard-layout__drawer-toggle {
		display: flex;
		padding: 1rem 1rem 0;
	}

	.dashboard-layout__main {
		display: flex;
		min-width: 0;
		flex: 1 1 0%;
		flex-direction: column;
	}

	.dashboard-layout__header {
		display: flex;
		min-height: 4rem;
		align-items: center;
		justify-content: space-between;
		border-bottom: 1px solid var(--color-border-primary);
		padding-inline: 1rem;
	}

	.dashboard-layout__content {
		flex: 1 1 auto;
	}

	.dashboard-layout__content--default {
		padding: 1rem;
	}

	.dashboard-layout__content--compact {
		padding: 0.5rem;
	}

	.dashboard-layout__content--spacious {
		padding: 1.5rem;
	}

	.dashboard-layout__footer {
		border-top: 1px solid var(--color-border-primary);
		padding: 0.75rem 1rem;
	}

	@media (min-width: 640px) {
		.dashboard-layout__header,
		.dashboard-layout__footer {
			padding-inline: 1.5rem;
		}
	}

	@media (min-width: 768px) {
		.dashboard-layout__sidebar {
			display: flex;
		}

		.dashboard-layout__overlay,
		.dashboard-layout__drawer,
		.dashboard-layout__drawer-toggle {
			display: none;
		}
	}

	@media (min-width: 1024px) {
		.dashboard-layout__header,
		.dashboard-layout__footer {
			padding-inline: 2rem;
		}
	}
</style>
