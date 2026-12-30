<script lang="ts">
	import { createAlertState } from '$stylist/notification/component/atom/alert/state.svelte';
	import type { RecipeAlert } from '$stylist/notification/interface/recipe/alert';
	import Icon from '$stylist/svg/component/atom/icon/index.svelte';

	import { NOTIFICATION_ALERT_MESSAGE } from '$stylist/notification/const/record/alert-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	const props: RecipeAlert = $props();
	const state = createAlertState(() => props);
	const t = useMessage(NOTIFICATION_ALERT_MESSAGE);
</script>

{#if state.open}
	<div role="alert" class={state.alertClasses} aria-live="polite" aria-atomic="true">
		<div class={state.mainContainerClasses}>
			{#if props.showIcon}
				<div class={state.iconContainerClasses}>
					<Icon name={state.IconComponent} class={state.iconClasses} aria-hidden="true" />
				</div>
			{/if}
			<div class={state.textContainerClasses}>
				{#if props.title}
					<h3 class={state.titleClasses}>{props.title}</h3>
				{/if}
				<div class={state.contentContainerClasses}>
					{#if props.content}
						{@render props.content()}
					{:else if props.children}
						{@render props.children()}
					{/if}
				</div>
			</div>
			{#if props.closable}
				<div class={state.closeButtonContainerClasses}>
					<button
						type="button"
						class={state.closeButtonClasses}
						aria-label={t('close')}
						onclick={state.handleClose}
					>
						<Icon name={state.XIcon} class="alert-close-icon" aria-hidden="true" />
					</button>
				</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	/* One tone over the surface of the current theme: the 50-900 steps do not change with it. */
	.alert-container {
		--alert-tone: var(--color-info-500);
		padding: 1rem;
		border-radius: var(--radius-1-5, 0.375rem);
		border: 1px solid color-mix(in srgb, var(--alert-tone) 40%, var(--color-background-primary));
		background-color: color-mix(in srgb, var(--alert-tone) 12%, var(--color-background-primary));
		color: var(--color-text-primary);
		box-shadow: var(--shadow-sm, 0 1px 2px rgb(15 23 42 / 0.08));
	}

	.alert-container.variant-success {
		--alert-tone: var(--color-success-500);
	}

	.alert-container.variant-warning {
		--alert-tone: var(--color-warning-500);
	}

	.alert-container.variant-error,
	.alert-container.variant-danger {
		--alert-tone: var(--color-danger-500);
	}

	.alert-container.variant-primary {
		--alert-tone: var(--color-primary-500);
	}

	.alert-container.variant-secondary {
		--alert-tone: var(--color-secondary-500);
	}

	.alert-content {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
	}

	.alert-text {
		flex: 1;
		min-width: 0;
	}

	.alert-close {
		flex: 0 0 auto;
		margin-left: auto;
	}

	/* Icon is a child component: it takes its colour from --icon-color, not from a scoped class. */
	.alert-icon-wrap {
		--icon-color: color-mix(in srgb, var(--alert-tone) 75%, var(--color-text-primary));
		flex: 0 0 auto;
	}

	.alert-title {
		font-size: 0.875rem;
		font-weight: 650;
		line-height: 1.25rem;
		margin: 0 0 0.25rem;
	}

	.alert-description {
		font-size: 0.875rem;
		line-height: 1.35;
		overflow-wrap: anywhere;
	}

	.alert-description :global(p) {
		margin: 0;
	}

	.alert-close-button {
		--icon-color: currentColor;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.75rem;
		height: 1.75rem;
		border: 0;
		border-radius: var(--radius-1-5, 0.375rem);
		background: transparent;
		color: inherit;
		cursor: pointer;
		opacity: 0.72;
	}

	.alert-close-button:hover {
		background: color-mix(in srgb, currentColor 12%, transparent);
		opacity: 1;
	}
</style>
