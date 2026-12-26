import VideoPreview from '$stylist/video/component/molecule/video-preview/index.svelte';
import { VIDEO_PROJECT_DEMO } from '$stylist/video/const/preset/video-project-demo';
import type { RecipeVideoPreview } from '$stylist/video/interface/recipe/video-preview';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Canvas playback of a project; without files it shows black frames. */
export default {
	component: VideoPreview,
	title: 'VideoPreview',
	description: 'Canvas playback of a project; without files it shows black frames.',
	args: { project: VIDEO_PROJECT_DEMO, files: new Map(), time: 0 }
} satisfies ContractStory<RecipeVideoPreview>;
