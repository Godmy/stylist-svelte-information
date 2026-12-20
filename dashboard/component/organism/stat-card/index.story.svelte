<script lang="ts">
	// Render of index.story.ts: preserves the example's snippets, callbacks or coordinated state.
	let args: RecipeStatCard & { text?: string; value?: string; trend?: string | number } = $props();

	import type { RecipeStatCard } from '$stylist/dashboard/interface/recipe/stat-card';

	import StatCard from '$stylist/dashboard/component/organism/stat-card/index.svelte';

	const sampleStats: RecipeStatCard[] = [
		{
			text: 'Total Components',
			value: '429',
			icon: 'package',
			trend: 'up',
			trendValue: '+23 this month',
			description: 'Production-ready Svelte 5 components'
		},
		{
			text: 'Test Coverage',
			value: '94%',
			icon: 'security',
			trend: 'neutral',
			description: 'Automated testing coverage'
		}
	];

	const values = $derived({ text: 'Total Components', value: '429', trend: 'up', ...args });
</script>

{#snippet preview()}
	<section class="_c1">
		{#each sampleStats as stat, statIndex (statIndex)}
			<StatCard
				{...args}
				text={stat.text}
				value={stat.value}
				icon={stat.icon}
				trend={stat.trend}
				trendValue={stat.trendValue}
				description={stat.description}
				animated={stat.animated}
			/>
		{/each}
		<StatCard
			{...args}
			text={values.text as string}
			value={values.value as string}
			trend={values.trend as 'up' | 'down' | 'neutral'}
			icon="package"
			description="Production-ready Svelte 5 components"
		/>
	</section>
{/snippet}
{@render preview()}

<style>
	._c1 {
		display: grid;
		gap: 1rem;
	}
	@media (min-width: 1024px) {
		._c1 {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
