import { resolveVideoPlacements } from '$stylist/video/function/resolve/video-placements';
import type { VideoProject } from '$stylist/video/type/struct/video-project';

/**
 * Cuts the clip under a timeline moment in two; the right part gets `clipId`. Returns the same
 * project inside a transition or closer than one frame to an edge.
 */
export function transformVideoClipSplit(
	project: VideoProject,
	time: number,
	clipId: string
): VideoProject {
	const frame = 1 / project.fps;
	const placement = resolveVideoPlacements(project).find(
		({ offset, duration, fadeIn, fadeOut }) =>
			time >= offset + Math.max(fadeIn, frame) &&
			time <= offset + duration - Math.max(fadeOut, frame)
	);
	if (!placement) return project;
	const cut = placement.clip.start + time - placement.offset;
	return {
		...project,
		clips: project.clips.flatMap((clip) =>
			clip.id === placement.clip.id
				? [
						{ ...clip, end: cut },
						{ id: clipId, sourceId: clip.sourceId, start: cut, end: clip.end }
					]
				: [clip]
		)
	};
}
