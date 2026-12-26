import type { VideoSource } from '$stylist/video/type/object/video-source';
import type { VideoProject } from '$stylist/video/type/struct/video-project';

/** Adds a source and its whole length as the last clip. The first clip sets an even frame size. */
export function transformVideoSourceAppend(
	project: VideoProject,
	source: VideoSource,
	clipId: string
): VideoProject {
	const first = project.clips.length === 0;
	return {
		...project,
		width: first ? Math.max(2, Math.round(source.width / 2) * 2) : project.width,
		height: first ? Math.max(2, Math.round(source.height / 2) * 2) : project.height,
		sources: [...project.sources, source],
		clips: [...project.clips, { id: clipId, sourceId: source.id, start: 0, end: source.duration }]
	};
}
