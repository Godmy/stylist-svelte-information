import { untrack } from 'svelte';
import { ManagerVideoPreview } from '$stylist/video/class/manager/video-preview';
import { resolveVideoDuration } from '$stylist/video/function/resolve/video-duration';
import { resolveVideoPlacements } from '$stylist/video/function/resolve/video-placements';
import type { RecipeVideoPreview } from '$stylist/video/interface/recipe/video-preview';

export function createVideoPreviewState(
	getProps: () => RecipeVideoPreview,
	setTime: (time: number) => void
) {
	const props = $derived(getProps());
	// Read apart from `props`, which changes on every tick: only a new project reloads the player.
	const project = $derived(props.project);
	const files = $derived(props.files);
	const duration = $derived(resolveVideoDuration(resolveVideoPlacements(project)));
	let canvas = $state<HTMLCanvasElement | null>(null);
	let playing = $state(false);
	let manager = $state.raw<ManagerVideoPreview | null>(null);
	/** Last moment the player reported, to tell its own ticks from a seek by the host. */
	let reported = -1;

	$effect(() => {
		if (!canvas) return;
		const created = new ManagerVideoPreview(canvas, {
			onTime: (time) => {
				reported = time;
				setTime(time);
			},
			onPlaying: (value) => (playing = value)
		});
		manager = created;
		return () => {
			manager = null;
			created.dispose();
		};
	});

	$effect(() => {
		const next = { project, files };
		if (manager) untrack(() => manager?.update(next.project, next.files));
	});

	$effect(() => {
		const time = props.time ?? 0;
		if (manager && time !== reported) untrack(() => manager?.seek(time));
	});

	return {
		get canvas() {
			return canvas;
		},
		set canvas(value: HTMLCanvasElement | null) {
			canvas = value;
		},
		get duration() {
			return duration;
		},
		get playing() {
			return playing;
		},
		toggle() {
			if (playing) manager?.pause();
			else manager?.play();
		},
		handleSeek(event: Event) {
			manager?.seek(parseFloat((event.target as HTMLInputElement).value));
		}
	};
}

export default createVideoPreviewState;
