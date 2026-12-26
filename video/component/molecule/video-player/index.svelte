<script lang="ts">
	import type { RecipeVideoPlayer } from '$stylist/video/interface/recipe/video-player';
	import { createVideoPlayerState } from '$stylist/video/component/molecule/video-player/state.svelte';
	import BaseIcon from '$stylist/svg/component/atom/icon/index.svelte';
	import Button from '$stylist/button/component/atom/button/index.svelte';

	import { VIDEO_VIDEO_PLAYER_MESSAGE } from '$stylist/video/const/record/video-player-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let props: RecipeVideoPlayer = $props();
	const state = createVideoPlayerState(() => props);
	const t = useMessage(VIDEO_VIDEO_PLAYER_MESSAGE);
</script>

<div class={state.hostClasses} style={state.hostStyle} {...state.restProps}>
	<video
		bind:this={state.videoRef}
		src={state.src}
		poster={state.poster}
		width={state.width}
		height={state.height}
		autoplay={state.autoPlay}
		muted={state.isMuted}
		loop={state.nativeLoop}
		onloadedmetadata={() => state.handleLoadedMetadata()}
		onplay={() => state.handlePlay()}
		onpause={() => state.handlePause()}
		onended={() => state.handleEnd()}
		ontimeupdate={() => state.handleTimeUpdate()}
		class={`vp-video ${state.videoClass}`}
		controls={false}
	>
		<track kind="captions" label={t('noCaptions')} srclang="en" src="" />
	</video>

	{#if state.showControls}
		<div
			class={`vp-controls ${state.controlsClass}`}
			style="--gradient-start: transparent; --gradient-end: color-mix(in srgb, var(--color-text-primary) 80%, transparent); background-image: var(--gradients-directional-vertical);"
		>
			<div class="vp-controls-top">
				<div class="vp-controls-left">
					<Button
						variant="ghost"
						size="sm"
						onclick={() => state.togglePlay()}
						aria-label={state.isPlaying ? t('pause') : t('play')}
					>
						{#if state.isPlaying}
							<BaseIcon name="pause" size={20} />
						{:else}
							<BaseIcon name="play" size={20} />
						{/if}
					</Button>

					<Button
						variant="ghost"
						size="sm"
						onclick={() => state.stepFrame(-1)}
						aria-label={t('previousFrame')}
					>
						<BaseIcon name="chevron-left" size={20} />
					</Button>

					<Button
						variant="ghost"
						size="sm"
						onclick={() => state.stepFrame(1)}
						aria-label={t('nextFrame')}
					>
						<BaseIcon name="chevron-right" size={20} />
					</Button>

					<Button
						variant="ghost"
						size="sm"
						onclick={() => state.toggleMute()}
						aria-label={state.isMuted ? t('unmute') : t('mute')}
					>
						{#if state.isMuted}
							<BaseIcon name="volume-x" size={20} />
						{:else}
							<BaseIcon name="volume-2" size={20} />
						{/if}
					</Button>

					<input
						type="range"
						min="0"
						max="1"
						step="0.01"
						value={state.volume}
						oninput={(e) => state.handleVolumeChange(e)}
						aria-label={t('volume')}
						class="vp-volume"
					/>

					<select
						value={state.playbackRate}
						onchange={(e) => state.handleRateChange(e)}
						aria-label={t('speed')}
						class="vp-speed"
					>
						{#each [0.25, 0.5, 1, 1.5, 2] as rate (rate)}
							<option value={rate}>{rate}×</option>
						{/each}
					</select>
				</div>

				<Button
					variant="ghost"
					size="sm"
					onclick={() => state.reloadVideo()}
					aria-label={t('reload')}
				>
					<BaseIcon name="rotate-ccw" size={20} />
				</Button>
			</div>

			<div class="vp-progress-wrap">
				<span class="vp-time-before">{state.formatTime(state.currentTime)}</span>
				<input
					type="range"
					min={state.start}
					max={state.end}
					step="any"
					value={state.currentTime}
					oninput={(e) => state.handleProgressChange(e)}
					aria-label={t('seek')}
					class="vp-progress"
				/>
				<span class="vp-time-after">{state.formatTime(state.duration)}</span>
			</div>
		</div>
	{/if}

	{#if state.title}
		<div class="vp-title">{state.title}</div>
	{/if}
</div>

<style>
	.video-player {
		position: relative;
		overflow: hidden;
		border-radius: 0.5rem;
		background-color: var(--color-neutral-900, #171923);
	}
	.vp-video {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
	.vp-controls {
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		padding: 1rem;
		color: var(--color-text-inverse);
	}
	.vp-controls-top {
		margin-bottom: 0.5rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.vp-controls-left {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	.vp-volume {
		width: 5rem;
		accent-color: white;
	}
	.vp-speed {
		border: 0;
		background: transparent;
		color: inherit;
		font-size: 0.75rem;
	}
	.vp-speed option {
		color: var(--color-text-primary);
		background: var(--color-background-primary);
	}
	.vp-progress-wrap {
		display: flex;
		align-items: center;
	}
	.vp-time-before {
		margin-right: 0.5rem;
		font-size: 0.75rem;
	}
	.vp-progress {
		flex: 1;
		accent-color: white;
	}
	.vp-time-after {
		margin-left: 0.5rem;
		font-size: 0.75rem;
	}
	.vp-title {
		background-color: color-mix(in srgb, var(--color-neutral-900) 50%, transparent);
		padding: 0.5rem;
		font-size: 0.875rem;
		color: var(--color-text-inverse);
	}
</style>
