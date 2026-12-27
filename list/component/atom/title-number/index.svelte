<script lang="ts">
	import type { RecipeTitleNumber } from '$stylist/list/interface/recipe/title-number';

	let { title, number }: RecipeTitleNumber = $props();
</script>

<div class="c-title-number">
	<strong class="title">{title}</strong>
	{#if number != null}
		<span class="number">{number}</span>
	{/if}
</div>

<style>
	.c-title-number {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 44px;
		padding: 0 1.05rem 0 0.35rem;
		border-bottom: 1px solid var(--color-border-primary);
	}

	.title {
		font-size: 13px;
	}

	.number {
		font-family: var(--font-mono, monospace);
		font-size: 12px;
		color: var(--color-text-secondary);
	}
</style>
