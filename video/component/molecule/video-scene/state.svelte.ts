import type { RecipeVideoScene } from '$stylist/video/interface/recipe/video-scene';

/** `autoplay` only starts a video; this also stops and resumes it with `active`. */
export function createVideoSceneState(getProps: () => RecipeVideoScene) {
	const active = $derived(getProps().active ?? true);
	let element = $state<HTMLVideoElement | null>(null);

	$effect(() => {
		if (!element) return;
		if (active) void element.play()?.catch(() => {});
		else element.pause();
	});

	return {
		get element() {
			return element;
		},
		set element(value: HTMLVideoElement | null) {
			element = value;
		}
	};
}

export default createVideoSceneState;
