import type { VideoClip } from '$stylist/video/type/object/video-clip';

/** A clip on the timeline, in seconds. `fadeIn` and `fadeOut` are its overlaps with the neighbours. */
export type VideoPlacement = {
	clip: VideoClip;
	offset: number;
	duration: number;
	fadeIn: number;
	fadeOut: number;
};
