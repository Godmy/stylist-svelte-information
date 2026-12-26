import type { AudioBufferSink, Input, VideoSample } from 'mediabunny';
import { ManagerVideoAudioMixer } from '$stylist/video/class/manager/video-audio-mixer';
import { drawVideoFrame } from '$stylist/video/function/script/draw-video-frame';
import { resolveVideoDuration } from '$stylist/video/function/resolve/video-duration';
import { resolveVideoLayers } from '$stylist/video/function/resolve/video-layers';
import { resolveVideoPlacements } from '$stylist/video/function/resolve/video-placements';
import type { VideoProject } from '$stylist/video/type/struct/video-project';

/**
 * Encodes a project to MP4 on this computer with WebCodecs; the files are not uploaded.
 * Errors to show: `empty-project`, `missing-file`, `no-video-encoder`, `no-audio-encoder`.
 */
export class ManagerVideoExport {
	/** Sound is mixed and interleaved with the picture in pieces of this many seconds. */
	private static readonly PIECE = 5;

	constructor(
		private readonly project: VideoProject,
		private readonly files: ReadonlyMap<string, Blob>
	) {}

	async run(
		options: { onProgress?: (progress: number) => void; signal?: AbortSignal } = {}
	): Promise<Blob> {
		const { onProgress, signal } = options;
		const media = await import('mediabunny');
		const { width, height, fps, clips, sources } = this.project;
		const placements = resolveVideoPlacements(this.project);
		const total = Math.round(resolveVideoDuration(placements) * fps);
		if (total < 1) throw new Error('empty-project');

		const format = new media.Mp4OutputFormat({ fastStart: 'in-memory' });
		const target = new media.BufferTarget();
		const output = new media.Output({ format, target });
		const inputs: Input[] = [];
		const videoSinks = new Map<string, InstanceType<typeof media.VideoSampleSink>>();
		const firstTimes = new Map<string, number>();
		const audioSinks = new Map<string, AudioBufferSink>();
		const frames = new Map<string, AsyncGenerator<VideoSample | null, void, unknown>>();

		try {
			for (const source of sources) {
				if (!clips.some(({ sourceId }) => sourceId === source.id)) continue;
				const file = this.files.get(source.id);
				if (!file) throw new Error('missing-file');
				const input = new media.Input({
					formats: media.ALL_FORMATS,
					source: new media.BlobSource(file)
				});
				inputs.push(input);
				const video = await input.getPrimaryVideoTrack();
				if (!video) throw new Error('missing-file');
				videoSinks.set(source.id, new media.VideoSampleSink(video));
				firstTimes.set(source.id, await video.getFirstTimestamp());
				const audio = source.hasAudio ? await input.getPrimaryAudioTrack() : null;
				if (audio) audioSinks.set(source.id, new media.AudioBufferSink(audio));
			}

			const canvas = new OffscreenCanvas(width, height);
			const context = canvas.getContext('2d', { alpha: false });
			const videoCodec = await media.getFirstEncodableVideoCodec(format.getSupportedVideoCodecs(), {
				width,
				height
			});
			if (!context || !videoCodec) throw new Error('no-video-encoder');
			const picture = new media.CanvasSource(canvas, {
				codec: videoCodec,
				bitrate: media.QUALITY_HIGH
			});
			output.addVideoTrack(picture, { frameRate: fps });

			const mixer = new ManagerVideoAudioMixer(placements, audioSinks);
			const { sampleRate, numberOfChannels } = mixer;
			let sound: InstanceType<typeof media.AudioBufferSource> | null = null;
			if (audioSinks.size) {
				const codec = await media.getFirstEncodableAudioCodec(['aac', 'opus'], {
					sampleRate,
					numberOfChannels
				});
				if (!codec) throw new Error('no-audio-encoder');
				sound = new media.AudioBufferSource({ codec, bitrate: media.QUALITY_HIGH });
				output.addAudioTrack(sound);
			}

			const layersAt = (frame: number) => resolveVideoLayers(placements, frame / fps);
			// Times of one clip in frame order, so its packets are decoded once.
			const timesOf = function* (clipId: string, frame: number) {
				for (let index = frame; index < total; index++) {
					const layer = layersAt(index).find((item) => item.clipId === clipId);
					if (!layer) return;
					yield Math.max(layer.time, firstTimes.get(layer.sourceId) ?? 0);
				}
			};

			await output.start();
			const piece = ManagerVideoExport.PIECE * fps;
			for (let frame = 0; frame < total; frame++) {
				signal?.throwIfAborted();
				if (sound && frame % piece === 0) {
					const first = Math.round((frame / fps) * sampleRate);
					const last = Math.round((Math.min(total, frame + piece) / fps) * sampleRate);
					await sound.add(await mixer.render(first, last - first));
				}
				const samples: VideoSample[] = [];
				try {
					const layers = [];
					for (const { clipId, sourceId, opacity } of layersAt(frame)) {
						let clipFrames = frames.get(clipId);
						if (!clipFrames) {
							clipFrames = videoSinks.get(sourceId)!.samplesAtTimestamps(timesOf(clipId, frame));
							frames.set(clipId, clipFrames);
						}
						const sample = (await clipFrames.next()).value;
						if (!sample) continue;
						samples.push(sample);
						layers.push({
							opacity,
							frame: {
								width: sample.displayWidth,
								height: sample.displayHeight,
								draw: sample.draw.bind(sample)
							}
						});
					}
					drawVideoFrame(context, layers);
				} finally {
					for (const sample of samples) sample.close();
				}
				await picture.add(frame / fps, 1 / fps);
				onProgress?.((frame + 1) / total);
			}
			await output.finalize();
			return new Blob([target.buffer!], { type: 'video/mp4' });
		} catch (error) {
			if (output.state === 'started') await output.cancel();
			throw error;
		} finally {
			for (const clipFrames of frames.values()) await clipFrames.return();
			for (const input of inputs) input.dispose();
		}
	}
}
