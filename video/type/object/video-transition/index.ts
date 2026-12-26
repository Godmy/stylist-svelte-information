import type { VideoTransitionKind } from '$stylist/video/type/alias/video-transition-kind';

/** Transition from the previous clip; its duration in seconds is the overlap of the two clips. */
export type VideoTransition = {
	kind: VideoTransitionKind;
	duration: number;
};
