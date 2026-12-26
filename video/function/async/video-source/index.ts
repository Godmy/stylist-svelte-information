import type { VideoSource } from '$stylist/video/type/object/video-source';

/** Reads a local file's facts. Throws `unsupported-file` when the browser cannot decode it. */
export async function asyncVideoSource(file: File, id: string): Promise<VideoSource> {
	const { ALL_FORMATS, BlobSource, Input } = await import('mediabunny');
	const input = new Input({ formats: ALL_FORMATS, source: new BlobSource(file) });
	try {
		const video = (await input.canRead()) ? await input.getPrimaryVideoTrack() : null;
		if (!video || !(await video.canDecode())) throw new Error('unsupported-file');
		const audio = await input.getPrimaryAudioTrack();
		return {
			id,
			name: file.name,
			duration: await input.computeDuration(),
			width: await video.getDisplayWidth(),
			height: await video.getDisplayHeight(),
			hasAudio: audio !== null && (await audio.canDecode())
		};
	} finally {
		input.dispose();
	}
}
