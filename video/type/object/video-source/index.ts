/** Facts about an imported file. The file itself stays outside the project, keyed by `id`. */
export type VideoSource = {
	id: string;
	name: string;
	/** Seconds. */
	duration: number;
	width: number;
	height: number;
	hasAudio: boolean;
};
