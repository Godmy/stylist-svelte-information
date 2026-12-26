import type { VideoPlacement } from '$stylist/video/type/struct/video-placement';

/** Length of the timeline in seconds. */
export function resolveVideoDuration(placements: VideoPlacement[]): number {
	const last = placements.at(-1);
	return last ? last.offset + last.duration : 0;
}
