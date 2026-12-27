<script lang="ts">
	const translateInteraction = useMessage(BREADCRUMB_INTERFACE_MESSAGE);

	import { BREADCRUMB_INTERFACE_MESSAGE } from '$stylist/breadcrumb/const/record/interface-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	import type { RecipeBreadcrumbsContainer } from '$stylist/breadcrumb/interface/recipe/breadcrumbs-container';

	let { children, class: className, ...restProps }: RecipeBreadcrumbsContainer = $props();
</script>

<nav aria-label={translateInteraction('breadcrumb')} class={className ?? ''} {...restProps}>
	{#if children}
		{@render children()}
	{/if}
</nav>
