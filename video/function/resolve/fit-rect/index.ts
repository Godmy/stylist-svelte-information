import type { DrawRect } from '$stylist/video/type/object/draw-rect';
import type { MediaFit } from '$stylist/video/type/alias/media-fit';

/** Centered destination rectangle for drawing a source into a target box with `cover` or `contain`. */
export function resolveFitRect(
	sourceWidth: number,
	sourceHeight: number,
	targetWidth: number,
	targetHeight: number,
	fit: MediaFit = 'cover'
): DrawRect {
	if (!(sourceWidth > 0 && sourceHeight > 0 && targetWidth > 0 && targetHeight > 0)) {
		return { x: 0, y: 0, width: 0, height: 0 };
	}
	const scaleX = targetWidth / sourceWidth;
	const scaleY = targetHeight / sourceHeight;
	const scale = fit === 'contain' ? Math.min(scaleX, scaleY) : Math.max(scaleX, scaleY);
	const width = sourceWidth * scale;
	const height = sourceHeight * scale;
	return { x: (targetWidth - width) / 2, y: (targetHeight - height) / 2, width, height };
}
