import type { VideoTransition } from '$stylist/video/type/object/video-transition';
import type { VideoProject } from '$stylist/video/type/struct/video-project';

/** Sets the transition into a clip, or turns it into a hard cut without one. */
export function transformVideoClipTransition(
	project: VideoProject,
	clipId: string,
	transition?: VideoTransition
): VideoProject {
	return {
		...project,
		clips: project.clips.map((clip) => {
			if (clip.id !== clipId) return clip;
			const { transition: _previous, ...cut } = clip;
			return transition ? { ...cut, transition } : cut;
		})
	};
}
