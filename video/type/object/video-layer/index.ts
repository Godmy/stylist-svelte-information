/** One clip visible at a moment, bottom layer first. */
export type VideoLayer = {
	clipId: string;
	sourceId: string;
	/** Position in the source, seconds. */
	time: number;
	/** 0-1 opacity over the layers below. */
	opacity: number;
	/** 0-1 sound level. */
	gain: number;
};
