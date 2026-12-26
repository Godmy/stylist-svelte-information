import type { VideoPlacement } from '$stylist/video/type/struct/video-placement';
import type { VideoProject } from '$stylist/video/type/struct/video-project';

/**
 * Clips laid end to end. A transition pulls its clip over the previous one by at most half of
 * the shorter clip, so more than two clips never overlap.
 */
export function resolveVideoPlacements(project: VideoProject): VideoPlacement[] {
	const placements: VideoPlacement[] = [];
	let cursor = 0;
	for (const clip of project.clips) {
		const duration = clip.end - clip.start;
		const previous = placements.at(-1);
		const fadeIn = previous
			? Math.max(0, Math.min(clip.transition?.duration ?? 0, previous.duration / 2, duration / 2))
			: 0;
		if (previous) previous.fadeOut = fadeIn;
		const offset = cursor - fadeIn;
		placements.push({ clip, offset, duration, fadeIn, fadeOut: 0 });
		cursor = offset + duration;
	}
	return placements;
}
