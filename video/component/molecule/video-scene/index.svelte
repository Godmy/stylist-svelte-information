<script lang="ts">
	import createVideoSceneState from '$stylist/video/component/molecule/video-scene/state.svelte';
	import type { RecipeVideoScene } from '$stylist/video/interface/recipe/video-scene';

	import { VIDEO_VIDEO_SCENE_MESSAGE } from '$stylist/video/const/record/video-scene-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let props: RecipeVideoScene = $props();
	const state = createVideoSceneState(() => props);
	const t = useMessage(VIDEO_VIDEO_SCENE_MESSAGE);
</script>

<video
	class="tc-video-scene"
	bind:this={state.element}
	src={props.src}
	poster={props.poster}
	muted
	playsinline
	loop
	autoplay={props.active ?? true}
	aria-label={props.label ?? t('label')}
></video>

<style>
	.tc-video-scene {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
</style>
