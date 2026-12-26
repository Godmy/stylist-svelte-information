import VideoEditor from '$stylist/video/component/organism/video-editor/index.svelte';
import type { RecipeVideoEditor } from '$stylist/video/interface/recipe/video-editor';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Trims, splits and joins local videos with dissolves and exports MP4 in the browser. */
export default {
	component: VideoEditor,
	title: 'VideoEditor',
	description:
		'Trims, splits and joins local videos with dissolves and exports MP4 in the browser.',
	args: {}
} satisfies ContractStory<RecipeVideoEditor>;
