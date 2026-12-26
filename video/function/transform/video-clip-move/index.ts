import type { VideoProject } from '$stylist/video/type/struct/video-project';

/** Moves a clip by `step` places in the order, stopping at the ends. */
export function transformVideoClipMove(
	project: VideoProject,
	clipId: string,
	step: number
): VideoProject {
	const from = project.clips.findIndex(({ id }) => id === clipId);
	const to = Math.max(0, Math.min(project.clips.length - 1, from + step));
	if (from < 0 || from === to) return project;
	const clips = [...project.clips];
	clips.splice(to, 0, ...clips.splice(from, 1));
	return { ...project, clips };
}
