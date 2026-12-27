<script lang="ts">
	import type { RecipeTextNumber } from '$stylist/list/interface/recipe/text-number';

	let {
		text,
		number,
		title,
		active = false,
		draggable = false,
		onclick,
		ondblclick,
		ondragstart
	}: RecipeTextNumber = $props();
</script>

<button
	type="button"
	class="c-text-number"
	class:is-active={active}
	{title}
	{draggable}
	{ondragstart}
	{onclick}
	{ondblclick}
>
	<span class="text">{text}</span>
	{#if number != null}
		<small class="number">{number}</small>
	{/if}
</button>

<style>
	.c-text-number {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 0.5rem;
		align-items: center;
		min-height: 28px;
		width: 100%;
		padding: 0.32rem 0.42rem;
		border: 1px solid transparent;
		border-radius: 8px;
		background: transparent;
		color: var(--color-text-primary);
		text-align: left;
		cursor: pointer;
	}

	.c-text-number:hover {
		border-color: var(--color-border-primary);
		background: var(--color-background-secondary);
	}

	.c-text-number.is-active {
		border-color: color-mix(in srgb, var(--color-primary-500) 45%, var(--color-border-primary));
		background: color-mix(in srgb, var(--color-primary-500) 15%, transparent);
		color: var(--color-primary-600);
	}

	.c-text-number.is-active .number {
		color: inherit;
	}

	.text {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-family: var(--font-mono, monospace);
		font-size: 11px;
	}

	.number {
		color: var(--color-text-secondary);
		font-size: 11px;
		margin-right: 0.25rem;
	}
</style>
