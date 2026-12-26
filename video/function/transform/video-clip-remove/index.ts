import type { VideoProject } from '$stylist/video/type/struct/video-project';

/** Removes a clip together with its source when no other clip uses it. */
export function transformVideoClipRemove(project: VideoProject, clipId: string): VideoProject {
	const clips = project.clips.filter(({ id }) => id !== clipId);
	return {
		...project,
		clips,
		sources: project.sources.filter(({ id }) => clips.some(({ sourceId }) => sourceId === id))
	};
}
