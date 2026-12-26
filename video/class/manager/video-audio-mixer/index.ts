import type { AudioBufferSink } from 'mediabunny';
import { resolveVideoGain } from '$stylist/video/function/resolve/video-gain';
import type { VideoPlacement } from '$stylist/video/type/struct/video-placement';

/** Mixes the timeline's sound piece by piece, so long projects never sit in memory whole. */
export class ManagerVideoAudioMixer {
	/** Decoded context around a piece: the resampler needs it to join pieces without clicks. */
	private static readonly PADDING = 0.05;

	constructor(
		private readonly placements: VideoPlacement[],
		private readonly sinks: Map<string, AudioBufferSink>,
		readonly sampleRate = 48000,
		readonly numberOfChannels = 2
	) {}

	/** Stereo mix of `length` samples from the sample `first` of the timeline. */
	async render(first: number, length: number): Promise<AudioBuffer> {
		const context = new OfflineAudioContext(this.numberOfChannels, length, this.sampleRate);
		const begin = first / this.sampleRate;
		const finish = (first + length) / this.sampleRate;
		for (const placement of this.placements) {
			const { clip, offset, duration, fadeIn, fadeOut } = placement;
			const from = Math.max(begin, offset);
			const to = Math.min(finish, offset + duration);
			const sink = this.sinks.get(clip.sourceId);
			if (!sink || to <= from) continue;
			const sourceFrom = clip.start + from - offset;
			const decodedFrom = Math.max(0, sourceFrom - ManagerVideoAudioMixer.PADDING);
			const buffer = await this.decode(
				context,
				sink,
				decodedFrom,
				sourceFrom + to - from + ManagerVideoAudioMixer.PADDING
			);
			if (!buffer) continue;
			const node = context.createBufferSource();
			const level = context.createGain();
			node.buffer = buffer;
			level.gain.setValueAtTime(resolveVideoGain(placement, from), from - begin);
			for (const time of [offset + fadeIn, offset + duration - fadeOut, to]) {
				if (time > from && time <= to)
					level.gain.linearRampToValueAtTime(resolveVideoGain(placement, time), time - begin);
			}
			node.connect(level).connect(context.destination);
			node.start(from - begin, sourceFrom - decodedFrom, to - from);
		}
		return context.startRendering();
	}

	private async decode(
		context: OfflineAudioContext,
		sink: AudioBufferSink,
		from: number,
		to: number
	): Promise<AudioBuffer | null> {
		let result: AudioBuffer | null = null;
		for await (const { buffer, timestamp } of sink.buffers(from, to)) {
			result ??= context.createBuffer(
				buffer.numberOfChannels,
				Math.ceil((to - from) * buffer.sampleRate),
				buffer.sampleRate
			);
			const position = Math.round((timestamp - from) * buffer.sampleRate);
			const skip = Math.max(0, -position);
			if (skip >= buffer.length || position >= result.length) continue;
			for (let channel = 0; channel < result.numberOfChannels; channel++) {
				const data = buffer.getChannelData(Math.min(channel, buffer.numberOfChannels - 1));
				result.copyToChannel(data.subarray(skip), channel, position + skip);
			}
		}
		return result;
	}
}
