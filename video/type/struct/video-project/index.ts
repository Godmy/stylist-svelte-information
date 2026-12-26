import type { VideoClip } from '$stylist/video/type/object/video-clip';
import type { VideoSource } from '$stylist/video/type/object/video-source';

/** JSON-portable edit: clips play one after another and never change the source files. */
export type VideoProject = {
	version: 1;
	width: number;
	height: number;
	fps: number;
	sources: VideoSource[];
	clips: VideoClip[];
};
