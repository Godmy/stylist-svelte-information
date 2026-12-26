<script lang="ts">
	import BaseIcon from '$stylist/svg/component/atom/icon/index.svelte';
	import Button from '$stylist/button/component/atom/button/index.svelte';
	import VideoClipStrip from '$stylist/video/component/molecule/video-clip-strip/index.svelte';
	import VideoPreview from '$stylist/video/component/molecule/video-preview/index.svelte';
	import createVideoEditorState from '$stylist/video/component/organism/video-editor/state.svelte';
	import type { RecipeVideoEditor } from '$stylist/video/interface/recipe/video-editor';

	let props: RecipeVideoEditor = $props();
	const state = createVideoEditorState(() => props);
	const t = state.t;
</script>

<section class={['video-editor', props.class].filter(Boolean).join(' ')} aria-label={t('editor')}>
	<div class="video-editor__bar">
		<label class="video-editor__add" data-disabled={state.busy || undefined}>
			<BaseIcon name="plus" size={16} />
			{t('add')}
			<input
				type="file"
				accept="video/*,.mkv,.mov"
				multiple
				disabled={state.busy}
				onchange={state.handleFiles}
				class="video-editor__file"
			/>
		</label>
		{#if state.progress !== null}
			<progress value={state.progress} max="1" aria-label={t('export')}></progress>
			<span role="status">{t('exporting', { percent: Math.floor(state.progress * 100) })}</span>
			<Button variant="ghost" size="sm" onclick={() => state.cancel()}>{t('cancel')}</Button>
		{:else if state.project.clips.length}
			<Button size="sm" disabled={state.busy} onclick={() => state.exportVideo()}
				>{t('export')}</Button
			>
		{/if}
		{#if state.resultUrl}
			<a href={state.resultUrl} download="video.mp4">{t('download')}</a>
		{/if}
	</div>

	{#if state.error}<p class="video-editor__error" role="alert">{state.error}</p>{/if}

	{#if state.project.clips.length}
		<VideoPreview project={state.project} files={state.files} bind:time={state.time} />
		<VideoClipStrip
			project={state.project}
			selectedId={state.selectedId}
			onselect={(id) => state.select(id)}
		/>
		{#if state.placement && state.source}
			<fieldset class="video-editor__clip" disabled={state.busy}>
				<legend>{state.source.name}</legend>
				<div class="video-editor__bar">
					<Button size="sm" variant="ghost" disabled={state.busy} onclick={() => state.split()}>
						<BaseIcon name="cut" size={16} />
						{t('split')}
					</Button>
					<Button
						size="sm"
						variant="ghost"
						disabled={state.busy}
						onclick={() => state.move(-1)}
						aria-label={t('moveLeft')}><BaseIcon name="chevron-left" size={16} /></Button
					>
					<Button
						size="sm"
						variant="ghost"
						disabled={state.busy}
						onclick={() => state.move(1)}
						aria-label={t('moveRight')}><BaseIcon name="chevron-right" size={16} /></Button
					>
					<Button size="sm" variant="ghost" disabled={state.busy} onclick={() => state.remove()}>
						<BaseIcon name="trash-2" size={16} />
						{t('remove')}
					</Button>
				</div>
				<label class="video-editor__field">
					<span>{t('start')}: {state.placement.clip.start.toFixed(2)}</span>
					<input
						type="range"
						min="0"
						max={state.source.duration}
						step="any"
						value={state.placement.clip.start}
						oninput={state.handleStart}
					/>
				</label>
				<label class="video-editor__field">
					<span>{t('end')}: {state.placement.clip.end.toFixed(2)}</span>
					<input
						type="range"
						min="0"
						max={state.source.duration}
						step="any"
						value={state.placement.clip.end}
						oninput={state.handleEnd}
					/>
				</label>
				{#if state.project.clips[0].id !== state.selectedId}
					<div class="video-editor__bar">
						<label>
							<input
								type="checkbox"
								checked={state.placement.clip.transition !== undefined}
								onchange={state.handleDissolve}
							/>
							{t('dissolve')}
						</label>
						{#if state.placement.clip.transition}
							<label>
								{t('dissolveDuration')}
								<input
									type="number"
									min="0.1"
									max="5"
									step="0.1"
									value={state.placement.clip.transition.duration}
									onchange={state.handleDissolveDuration}
								/>
							</label>
						{/if}
					</div>
				{/if}
			</fieldset>
		{/if}
	{:else}
		<p class="video-editor__empty">{t('empty')}</p>
	{/if}
</section>

<style>
	.video-editor {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1rem;
		color: var(--color-text-primary);
	}
	.video-editor__bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
	}
	.video-editor__add {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.375rem 0.75rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.375rem;
		cursor: pointer;
	}
	.video-editor__add[data-disabled] {
		opacity: 0.5;
		cursor: default;
	}
	.video-editor__add:focus-within {
		outline: 2px solid var(--color-primary-500);
	}
	.video-editor__file {
		position: absolute;
		inset: 0;
		width: 100%;
		opacity: 0;
		cursor: inherit;
	}
	.video-editor__clip {
		display: grid;
		gap: 0.75rem;
		min-width: 0;
		margin: 0;
		padding: 0.75rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.5rem;
	}
	.video-editor__field {
		display: grid;
		grid-template-columns: 8rem minmax(0, 1fr);
		align-items: center;
		gap: 0.75rem;
		font-variant-numeric: tabular-nums;
	}
	.video-editor__field input {
		accent-color: var(--color-primary-500);
	}
	.video-editor__error {
		margin: 0;
		color: var(--color-danger-600);
	}
	.video-editor__empty {
		margin: 0;
		padding: 3rem 1rem;
		border: 1px dashed var(--color-border-primary);
		border-radius: 0.5rem;
		text-align: center;
		color: var(--color-text-secondary);
	}
</style>
