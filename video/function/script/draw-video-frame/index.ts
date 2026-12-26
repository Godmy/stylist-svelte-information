import { resolveFitRect } from '$stylist/video/function/resolve/fit-rect';
import type { ContractVideoFrame } from '$stylist/video/interface/contract/video-frame';

/** Clears the canvas and stacks frames, each letterboxed on black. Shared by preview and export. */
export function drawVideoFrame(
	context: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
	layers: { frame: ContractVideoFrame; opacity: number }[]
): void {
	const { width, height } = context.canvas;
	context.globalAlpha = 1;
	context.fillStyle = '#000';
	context.fillRect(0, 0, width, height);
	for (const { frame, opacity } of layers) {
		const fit = resolveFitRect(frame.width, frame.height, width, height, 'contain');
		const x = Math.round(fit.x);
		const y = Math.round(fit.y);
		const w = width - 2 * x;
		const h = height - 2 * y;
		context.globalAlpha = opacity;
		// Only the bars: black under the picture would darken it halfway through a dissolve.
		context.beginPath();
		context.rect(0, 0, width, height);
		context.rect(x, y, w, h);
		context.fill('evenodd');
		frame.draw(context, x, y, w, h);
	}
	context.globalAlpha = 1;
}
