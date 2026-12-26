import VideoClipStrip from '$stylist/video/component/molecule/video-clip-strip/index.svelte';
import { VIDEO_PROJECT_DEMO } from '$stylist/video/const/preset/video-project-demo';
import type { RecipeVideoClipStrip } from '$stylist/video/interface/recipe/video-clip-strip';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Clips of a project in order, sized by length; a double edge marks a dissolve. */
export default {
	component: VideoClipStrip,
	title: 'VideoClipStrip',
	description: 'Clips of a project in order, sized by length; a double edge marks a dissolve.',
	args: { project: VIDEO_PROJECT_DEMO, selectedId: 'two' }
} satisfies ContractStory<RecipeVideoClipStrip>;
