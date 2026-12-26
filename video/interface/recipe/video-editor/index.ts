import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotClass } from '$stylist/theme/interface/slot/class';
import type { VideoProject } from '$stylist/video/type/struct/video-project';

export interface RecipeVideoEditor extends ComputeIntersectAll<[SlotClass]> {
	/** Called after every edit with the JSON project; the files are not part of it. */
	onchange?: (project: VideoProject) => void;
	/** Called with the finished MP4, besides the download link. */
	onexport?: (video: Blob) => void;
}
