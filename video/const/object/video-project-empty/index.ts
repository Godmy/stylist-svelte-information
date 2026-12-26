import type { VideoProject } from '$stylist/video/type/struct/video-project';

/** A project without clips; the first imported source sets its frame size. */
export const VIDEO_PROJECT_EMPTY: VideoProject = {
	version: 1,
	width: 1280,
	height: 720,
	fps: 30,
	sources: [],
	clips: []
};
