import { resolveVideoGain } from '$stylist/video/function/resolve/video-gain';
import type { VideoLayer } from '$stylist/video/type/object/video-layer';
import type { VideoPlacement } from '$stylist/video/type/struct/video-placement';

/** What is on screen at a timeline moment: one clip, or two inside a transition. */
export function resolveVideoLayers(placements: VideoPlacement[], time: number): VideoLayer[] {
	return placements
		.filter(({ offset, duration }) => time >= offset && time < offset + duration)
		.map((placement) => ({
			clipId: placement.clip.id,
			sourceId: placement.clip.sourceId,
			time: placement.clip.start + time - placement.offset,
			opacity: placement.fadeIn > 0 ? Math.min(1, (time - placement.offset) / placement.fadeIn) : 1,
			gain: resolveVideoGain(placement, time)
		}));
}
