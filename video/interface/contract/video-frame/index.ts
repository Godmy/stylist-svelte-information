/** A decoded picture the compositor can draw: a `<video>` in the preview, a sample in the export. */
export interface ContractVideoFrame {
	width: number;
	height: number;
	draw: (
		context: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
		x: number,
		y: number,
		width: number,
		height: number
	) => void;
}
