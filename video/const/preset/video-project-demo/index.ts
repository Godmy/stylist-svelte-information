import type { VideoProject } from '$stylist/video/type/struct/video-project';

/** Two sources, three clips and a dissolve, for stories that need no files. */
export const VIDEO_PROJECT_DEMO: VideoProject = {
	version: 1,
	width: 1280,
	height: 720,
	fps: 30,
	sources: [
		{ id: 'sea', name: 'sea.mp4', duration: 12, width: 1280, height: 720, hasAudio: true },
		{ id: 'city', name: 'city.mp4', duration: 8, width: 1920, height: 1080, hasAudio: false }
	],
	clips: [
		{ id: 'one', sourceId: 'sea', start: 0, end: 6 },
		{
			id: 'two',
			sourceId: 'city',
			start: 1,
			end: 5,
			transition: { kind: 'dissolve', duration: 1 }
		},
		{ id: 'three', sourceId: 'sea', start: 8, end: 11 }
	]
};
