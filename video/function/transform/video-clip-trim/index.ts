import type { VideoProject } from '$stylist/video/type/struct/video-project';

/** Moves the edges of a clip inside its source, keeping at least one frame. */
export function transformVideoClipTrim(
	project: VideoProject,
	clipId: string,
	edges: { start?: number; end?: number }
): VideoProject {
	const frame = 1 / project.fps;
	return {
		...project,
		clips: project.clips.map((clip) => {
			const source = project.sources.find(({ id }) => id === clip.sourceId);
			if (clip.id !== clipId || !source) return clip;
			const start =
				edges.start === undefined
					? clip.start
					: Math.max(0, Math.min(edges.start, (edges.end ?? clip.end) - frame));
			const end =
				edges.end === undefined
					? clip.end
					: Math.min(source.duration, Math.max(edges.end, start + frame));
			return { ...clip, start, end };
		})
	};
}
