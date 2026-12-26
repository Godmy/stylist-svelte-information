import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotClass } from '$stylist/theme/interface/slot/class';
import type { VideoProject } from '$stylist/video/type/struct/video-project';

export interface RecipeVideoClipStrip extends ComputeIntersectAll<[SlotClass]> {
	project: VideoProject;
	selectedId?: string;
	onselect?: (clipId: string) => void;
}
