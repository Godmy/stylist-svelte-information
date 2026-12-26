import type { VideoTransition } from '$stylist/video/type/object/video-transition';

/** The `[start, end)` seconds of a source. Its place on the timeline follows from the clip order. */
export type VideoClip = {
	id: string;
	sourceId: string;
	start: number;
	end: number;
	/** Transition from the previous clip; ignored on the first one. */
	transition?: VideoTransition;
};
