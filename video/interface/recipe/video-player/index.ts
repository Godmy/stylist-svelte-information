import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotClass } from '$stylist/theme/interface/slot/class';
import type { SlotDimensionable } from '$stylist/layout/interface/slot/dimensionable';
export interface RecipeVideoPlayer extends ComputeIntersectAll<
	[SlotClass, Omit<HTMLAttributes<HTMLDivElement>, 'class'>, SlotDimensionable]
> {
	src?: string;
	poster?: string;
	title?: string;
	showControls?: boolean;
	autoPlay?: boolean;
	loop?: boolean;
	muted?: boolean;
	/** Seconds; playback stays inside `start`-`end`, and `loop` repeats that range. */
	start?: number;
	end?: number;
	/** Frames per second of the file, for stepping by one frame. 30 by default. */
	frameRate?: number;
	videoClass?: string;
	controlsClass?: string;
}
