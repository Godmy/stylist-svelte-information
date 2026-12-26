import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotClass } from '$stylist/theme/interface/slot/class';
import type { VideoProject } from '$stylist/video/type/struct/video-project';

export interface RecipeVideoPreview extends ComputeIntersectAll<[SlotClass]> {
	project: VideoProject;
	/** Source files by source id. */
	files: ReadonlyMap<string, Blob>;
	/** Bindable playhead, seconds; set it to seek. */
	time?: number;
}
