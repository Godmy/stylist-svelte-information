import type { VideoProject } from '$stylist/video/type/struct/video-project';

/** Whether unknown JSON is a playable project: known sources, clips inside them, unique ids. */
export function isVideoProject(value: unknown): value is VideoProject {
	const positive = (number: unknown): number is number =>
		typeof number === 'number' && Number.isFinite(number) && number > 0;
	const project = value as VideoProject | null;
	if (
		!project ||
		typeof project !== 'object' ||
		project.version !== 1 ||
		![project.width, project.height, project.fps].every(positive) ||
		!Array.isArray(project.sources) ||
		!Array.isArray(project.clips)
	)
		return false;
	const unique = (items: unknown[]) =>
		items.every((item) => typeof (item as { id?: unknown } | null)?.id === 'string') &&
		new Set(items.map((item) => (item as { id: string }).id)).size === items.length;
	return (
		unique(project.sources) &&
		unique(project.clips) &&
		project.sources.every(
			(source) =>
				typeof source.name === 'string' &&
				typeof source.hasAudio === 'boolean' &&
				[source.duration, source.width, source.height].every(positive)
		) &&
		project.clips.every((clip) => {
			const source = project.sources.find(({ id }) => id === clip.sourceId);
			return (
				source !== undefined &&
				Number.isFinite(clip.start) &&
				clip.start >= 0 &&
				positive(clip.end) &&
				clip.end > clip.start &&
				clip.end <= source.duration &&
				(clip.transition === undefined ||
					(clip.transition?.kind === 'dissolve' && positive(clip.transition.duration)))
			);
		})
	);
}
