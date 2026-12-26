import type { VideoPlacement } from '$stylist/video/type/struct/video-placement';

/** Sound level of a clip at a timeline moment: linear ramps across its overlaps. */
export function resolveVideoGain(placement: VideoPlacement, time: number): number {
	const { offset, duration, fadeIn, fadeOut } = placement;
	const rise = fadeIn > 0 ? (time - offset) / fadeIn : 1;
	const fall = fadeOut > 0 ? (offset + duration - time) / fadeOut : 1;
	return Math.max(0, Math.min(1, rise, fall));
}
