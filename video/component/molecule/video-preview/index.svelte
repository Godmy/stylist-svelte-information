<script lang="ts">
	import BaseIcon from '$stylist/svg/component/atom/icon/index.svelte';
	import Button from '$stylist/button/component/atom/button/index.svelte';
	import createVideoPreviewState from '$stylist/video/component/molecule/video-preview/state.svelte';
	import { VIDEO_VIDEO_EDITOR_MESSAGE } from '$stylist/video/const/record/video-editor-message';
	import { formatTime } from '$stylist/video/function/script/format-time';
	import type { RecipeVideoPreview } from '$stylist/video/interface/recipe/video-preview';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { time = $bindable(0), ...props }: RecipeVideoPreview = $props();
	const state = createVideoPreviewState(
		() => ({ ...props, time }),
		(value) => (time = value)
	);
	const t = useMessage(VIDEO_VIDEO_EDITOR_MESSAGE);
</script>

<div class={['video-preview', props.class].filter(Boolean).join(' ')}>
	<canvas bind:this={state.canvas} class="video-preview__canvas"></canvas>
	<div class="video-preview__bar">
		<Button
			variant="ghost"
			size="sm"
			onclick={() => state.toggle()}
			aria-label={state.playing ? t('pause') : t('play')}
		>
			<BaseIcon name={state.playing ? 'pause' : 'play'} size={20} />
		</Button>
		<input
			type="range"
			min="0"
			max={state.duration}
			step="any"
			value={time}
			oninput={state.handleSeek}
			aria-label={t('seek')}
			class="video-preview__seek"
		/>
		<span class="video-preview__time">{formatTime(time)} / {formatTime(state.duration)}</span>
	</div>
</div>

<style>
	.video-preview {
		display: grid;
		gap: 0.5rem;
	}
	.video-preview__canvas {
		width: 100%;
		max-height: 60vh;
		object-fit: contain;
		border-radius: 0.5rem;
		background: #000;
	}
	.video-preview__bar {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	.video-preview__seek {
		flex: 1;
		min-width: 0;
		accent-color: var(--color-primary-500);
	}
	.video-preview__time {
		font-size: 0.8125rem;
		font-variant-numeric: tabular-nums;
		color: var(--color-text-secondary);
	}
</style>
