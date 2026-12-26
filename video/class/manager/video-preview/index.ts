import { drawVideoFrame } from '$stylist/video/function/script/draw-video-frame';
import { resolveVideoDuration } from '$stylist/video/function/resolve/video-duration';
import { resolveVideoLayers } from '$stylist/video/function/resolve/video-layers';
import { resolveVideoPlacements } from '$stylist/video/function/resolve/video-placements';
import type { VideoPlacement } from '$stylist/video/type/struct/video-placement';
import type { VideoProject } from '$stylist/video/type/struct/video-project';

/**
 * Plays a project on a canvas. Each clip near the playhead has its own `<video>`, which gives
 * sound and lets two clips of one source overlap. The clock waits while a frame is loading.
 */
export class ManagerVideoPreview {
	private static readonly DRIFT = 0.15;
	private placements: VideoPlacement[] = [];
	private elements = new Map<string, HTMLVideoElement>();
	private urls = new Map<Blob, string>();
	private files: ReadonlyMap<string, Blob> = new Map();
	private time = 0;
	private playing = false;
	private last = 0;
	private request = 0;

	constructor(
		private readonly canvas: HTMLCanvasElement,
		private readonly events: {
			onTime: (time: number) => void;
			onPlaying: (playing: boolean) => void;
		}
	) {
		document.addEventListener('visibilitychange', this.handleVisibility);
	}

	update(project: VideoProject, files: ReadonlyMap<string, Blob>) {
		this.files = files;
		this.placements = resolveVideoPlacements(project);
		this.canvas.width = project.width;
		this.canvas.height = project.height;
		const used = new Set(files.values());
		for (const [clipId, element] of this.elements) {
			const placement = this.placements.find(({ clip }) => clip.id === clipId);
			if (!placement || !files.has(placement.clip.sourceId)) this.release(clipId, element);
		}
		for (const [file, url] of this.urls) {
			if (used.has(file)) continue;
			URL.revokeObjectURL(url);
			this.urls.delete(file);
		}
		this.seek(this.time);
	}

	seek(time: number) {
		this.time = Math.max(0, Math.min(time, resolveVideoDuration(this.placements)));
		this.sync(true);
		this.draw();
		this.events.onTime(this.time);
	}

	play() {
		if (this.playing || !this.placements.length) return;
		if (this.time >= resolveVideoDuration(this.placements) - 0.01) this.seek(0);
		this.playing = true;
		this.last = performance.now();
		this.events.onPlaying(true);
		this.sync();
		this.request = requestAnimationFrame(this.tick);
	}

	pause() {
		if (!this.playing) return;
		this.playing = false;
		cancelAnimationFrame(this.request);
		for (const element of this.elements.values()) element.pause();
		this.events.onPlaying(false);
	}

	dispose() {
		this.pause();
		document.removeEventListener('visibilitychange', this.handleVisibility);
		for (const [clipId, element] of this.elements) this.release(clipId, element);
		for (const url of this.urls.values()) URL.revokeObjectURL(url);
		this.urls.clear();
	}

	private handleVisibility = () => {
		if (document.hidden) this.pause();
	};

	private tick = (now: number) => {
		if (!this.playing) return;
		const elapsed = Math.max(0, now - this.last) / 1000;
		this.last = now;
		if (this.draw()) {
			const duration = resolveVideoDuration(this.placements);
			this.time = Math.min(duration, this.time + elapsed);
			this.events.onTime(this.time);
			if (this.time >= duration) return this.pause();
		}
		this.sync();
		this.request = requestAnimationFrame(this.tick);
	};

	/** The end of the timeline shows its last frame. */
	private layers() {
		const end = resolveVideoDuration(this.placements) - 0.001;
		return resolveVideoLayers(this.placements, Math.max(0, Math.min(this.time, end)));
	}

	private sync(exact = false) {
		const layers = this.layers();
		const active = new Set(layers.map(({ clipId }) => clipId));
		const next = this.placements.find(({ offset }) => offset > this.time);
		for (const [clipId, element] of this.elements) {
			if (active.has(clipId)) continue;
			if (clipId === next?.clip.id) element.pause();
			else this.release(clipId, element);
		}
		for (const { clipId, sourceId, time, gain } of layers) {
			const element = this.element(clipId, sourceId, time);
			if (!element) continue;
			element.volume = gain;
			const drift = Math.abs(element.currentTime - time);
			if (!element.seeking && drift > (exact ? 0.001 : ManagerVideoPreview.DRIFT))
				element.currentTime = time;
			else if (element.seeking && exact) element.currentTime = time;
			if (this.playing && element.paused && !element.ended) void element.play().catch(() => {});
		}
		if (next) {
			const element = this.element(next.clip.id, next.clip.sourceId, next.clip.start);
			if (element && !element.seeking && Math.abs(element.currentTime - next.clip.start) > 0.001)
				element.currentTime = next.clip.start;
		}
	}

	/** Draws the current moment; false while one of its frames is not decoded yet. */
	private draw(): boolean {
		const context = this.canvas.getContext('2d');
		if (!context) return false;
		const layers = this.layers();
		const frames = [];
		for (const { clipId, sourceId, opacity } of layers) {
			const element = this.elements.get(clipId);
			if (!element || !this.files.has(sourceId)) continue;
			if (element.readyState < 2 || element.seeking) return false;
			frames.push({
				opacity,
				frame: {
					width: element.videoWidth,
					height: element.videoHeight,
					draw: (
						target: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
						x: number,
						y: number,
						width: number,
						height: number
					) => target.drawImage(element, x, y, width, height)
				}
			});
		}
		drawVideoFrame(context, frames);
		return true;
	}

	private element(clipId: string, sourceId: string, time: number) {
		const existing = this.elements.get(clipId);
		if (existing) return existing;
		const file = this.files.get(sourceId);
		if (!file) return null;
		let url = this.urls.get(file);
		if (!url) {
			url = URL.createObjectURL(file);
			this.urls.set(file, url);
		}
		const element = document.createElement('video');
		element.preload = 'auto';
		element.playsInline = true;
		element.src = url;
		element.currentTime = time;
		const redraw = () => {
			if (!this.playing) this.draw();
		};
		element.addEventListener('loadeddata', redraw);
		element.addEventListener('seeked', redraw);
		this.elements.set(clipId, element);
		return element;
	}

	private release(clipId: string, element: HTMLVideoElement) {
		element.pause();
		element.removeAttribute('src');
		element.load();
		this.elements.delete(clipId);
	}
}
