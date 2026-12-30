<script lang="ts">
	import type { RecipeNotificationCenter } from '$stylist/notification/interface/recipe/notification-center';
	import { createNotificationCenterState } from '$stylist/notification/component/organism/notification-center/state.svelte';
	import Icon from '$stylist/svg/component/atom/icon/index.svelte';
	import Counter from '$stylist/notification/component/molecule/counter/index.svelte';
	import Timestamp from '$stylist/calendar/component/atom/timestamp/index.svelte';

	import { NOTIFICATION_NOTIFICATION_CENTER_MESSAGE } from '$stylist/notification/const/record/notification-center-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let props: RecipeNotificationCenter = $props();
	const state = createNotificationCenterState(() => props);
	const t = useMessage(NOTIFICATION_NOTIFICATION_CENTER_MESSAGE);
</script>

<div class={state.containerClasses} {...state.restProps}>
	<div class="notification-center__header">
		<div class="notification-center__title">
			<Icon name="bell" class="notification-center__title-icon" />
			<h3 class="notification-center__title-text">{t('heading')}</h3>
		</div>
		{#if state.showUnreadCount}
			<Counter count={state.unread} showZero={false} variant="danger" size="sm" />
		{/if}
	</div>

	{#if state.canMarkAllRead || state.canClearAll}
		<div class="notification-center__toolbar">
			{#if state.canMarkAllRead}
				<button type="button" class="notification-center__action" onclick={state.handleMarkAllRead}>
					<Icon name="check-check" class="notification-center__action-icon" />
					{t('markAllRead')}
				</button>
			{/if}
			{#if state.canClearAll}
				<button type="button" class="notification-center__action" onclick={state.handleClearAll}>
					<Icon name="trash-2" class="notification-center__action-icon" />
					{t('clearAll')}
				</button>
			{/if}
		</div>
	{/if}

	<div class="notification-center__list">
		{#each state.notifications as notification (notification.id)}
			<button
				type="button"
				class="notification-center__item"
				class:notification-center__item--unread={!notification.read}
				data-tone={notification.type ?? 'info'}
				onclick={() => state.handleNotificationClick(notification)}
			>
				<Icon svg={state.getTypeIcon(notification.type)} class="notification-center__item-icon" />
				<div class="notification-center__item-body">
					<div class="notification-center__item-title">{notification.title}</div>
					{#if notification.message}
						<div class="notification-center__item-message">{notification.message}</div>
					{/if}
				</div>
				{#if state.showTimestamp && notification.timestamp}
					<Timestamp
						timestamp={notification.timestamp}
						showRelative
						class="notification-center__item-timestamp"
					/>
				{/if}
			</button>
		{:else}
			<div class="notification-center__empty">{t('empty')}</div>
		{/each}
	</div>

	{#if state.canFetchMore}
		<button type="button" class="notification-center__fetch-more" onclick={state.handleFetchMore}>
			{t('loadMore')}
		</button>
	{/if}
</div>

<style>
	.notification-center {
		border-radius: var(--radius-2, 0.5rem);
		border: 1px solid var(--color-border-primary);
		background: var(--color-background-primary);
		color: var(--color-text-primary);
		padding: 1rem;
	}

	.notification-center__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	/* Icon is a child component: it takes its colour from --icon-color, not from a scoped class. */
	.notification-center__title {
		--icon-color: var(--color-text-secondary);
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.notification-center__title-text {
		font-size: 1rem;
		font-weight: 600;
		color: var(--color-text-primary);
		margin: 0;
	}

	.notification-center__toolbar {
		display: flex;
		gap: 0.5rem;
		margin-top: 0.75rem;
	}

	.notification-center__action {
		--icon-color: currentColor;
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		border: 1px solid var(--color-border-primary);
		border-radius: var(--radius-1-5, 0.375rem);
		background: var(--color-background-primary);
		color: var(--color-text-secondary);
		padding: 0.375rem 0.625rem;
		font-family: inherit;
		font-size: 0.75rem;
		font-weight: 600;
		cursor: pointer;
	}

	.notification-center__action:hover {
		color: var(--color-text-primary);
		background: var(--color-background-secondary);
	}

	.notification-center__list {
		margin-top: 0.75rem;
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
	}

	/* One tone over the surface of the current theme: the 50-900 steps do not change with it. */
	.notification-center__item {
		--notification-tone: var(--color-text-secondary);
		--icon-color: color-mix(in srgb, var(--notification-tone) 75%, var(--color-text-primary));
		display: flex;
		align-items: flex-start;
		gap: 0.625rem;
		width: 100%;
		border: 1px solid var(--color-border-primary);
		border-radius: var(--radius-1-5, 0.375rem);
		background: var(--color-background-primary);
		color: var(--color-text-primary);
		padding: 0.625rem;
		font-family: inherit;
		text-align: left;
		cursor: pointer;
	}

	.notification-center__item:hover {
		background: var(--color-background-secondary);
	}

	.notification-center__item--unread {
		border-color: color-mix(in srgb, var(--color-primary-500) 40%, var(--color-background-primary));
		background: color-mix(in srgb, var(--color-primary-500) 12%, var(--color-background-primary));
	}

	.notification-center__item--unread:hover {
		background: color-mix(in srgb, var(--color-primary-500) 20%, var(--color-background-primary));
	}

	.notification-center__item[data-tone='info'] {
		--notification-tone: var(--color-info-500);
	}

	.notification-center__item[data-tone='primary'] {
		--notification-tone: var(--color-primary-500);
	}

	.notification-center__item[data-tone='success'] {
		--notification-tone: var(--color-success-500);
	}

	.notification-center__item[data-tone='warning'] {
		--notification-tone: var(--color-warning-500);
	}

	.notification-center__item:is([data-tone='danger'], [data-tone='error']) {
		--notification-tone: var(--color-danger-500);
	}

	.notification-center__item :global(.notification-center__item-icon) {
		flex-shrink: 0;
		margin-top: 0.125rem;
	}

	.notification-center__item-body {
		flex: 1;
		min-width: 0;
	}

	.notification-center__item-title {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-text-primary);
	}

	.notification-center__item-message {
		margin-top: 0.125rem;
		font-size: 0.8125rem;
		color: var(--color-text-secondary);
	}

	.notification-center__item :global(.notification-center__item-timestamp) {
		flex-shrink: 0;
		color: var(--color-text-secondary);
		font-size: 0.75rem;
	}

	.notification-center__empty {
		padding: 1rem 0;
		text-align: center;
		font-size: 0.875rem;
		color: var(--color-text-secondary);
	}

	.notification-center__fetch-more {
		width: 100%;
		margin-top: 0.75rem;
		border: 1px dashed var(--color-border-primary);
		border-radius: var(--radius-1-5, 0.375rem);
		background: transparent;
		color: var(--color-text-secondary);
		padding: 0.5rem;
		font-family: inherit;
		font-size: 0.8125rem;
		font-weight: 600;
		cursor: pointer;
	}

	.notification-center__fetch-more:hover {
		color: var(--color-text-primary);
		background: var(--color-background-secondary);
	}
</style>
