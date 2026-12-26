<script lang="ts">
	import { VIDEO_VIDEO_EDITOR_MESSAGE } from '$stylist/video/const/record/video-editor-message';
	import { formatTime } from '$stylist/video/function/script/format-time';
	import type { RecipeVideoClipStrip } from '$stylist/video/interface/recipe/video-clip-strip';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let props: RecipeVideoClipStrip = $props();
	const t = useMessage(VIDEO_VIDEO_EDITOR_MESSAGE);
</script>

<ol class={['video-clip-strip', props.class].filter(Boolean).join(' ')} aria-label={t('clips')}>
	{#each props.project.clips as clip, index (clip.id)}
		<li class="video-clip-strip__item" style:flex-grow={clip.end - clip.start}>
			<button
				type="button"
				class="video-clip-strip__clip"
				data-dissolve={(index > 0 && clip.transition !== undefined) || undefined}
				aria-pressed={clip.id === props.selectedId}
				onclick={() => props.onselect?.(clip.id)}
			>
				<span class="video-clip-strip__name"
					>{index + 1}. {props.project.sources.find(({ id }) => id === clip.sourceId)?.name}</span
				>
				<span class="video-clip-strip__time">{formatTime(clip.start)}–{formatTime(clip.end)}</span>
			</button>
		</li>
	{/each}
</ol>

<style>
	.video-clip-strip {
		display: flex;
		gap: 0.25rem;
		margin: 0;
		padding: 0.25rem;
		overflow-x: auto;
		list-style: none;
	}
	.video-clip-strip__item {
		flex-basis: 0;
		min-width: 6rem;
	}
	.video-clip-strip__clip {
		display: grid;
		gap: 0.25rem;
		width: 100%;
		padding: 0.5rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.375rem;
		background: var(--color-background-secondary);
		color: var(--color-text-primary);
		font: inherit;
		text-align: start;
		cursor: pointer;
	}
	.video-clip-strip__clip[data-dissolve] {
		border-inline-start: 0.375rem double var(--color-primary-500);
	}
	.video-clip-strip__clip[aria-pressed='true'] {
		outline: 2px solid var(--color-primary-500);
		outline-offset: 1px;
	}
	.video-clip-strip__name {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: 0.875rem;
	}
	.video-clip-strip__time {
		font-size: 0.75rem;
		color: var(--color-text-secondary);
	}
</style>
