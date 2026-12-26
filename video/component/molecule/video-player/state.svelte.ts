import type { HTMLAttributes } from 'svelte/elements';
import type { SlotThemeBorder } from '$stylist/theme/interface/slot/theme-border';
import type { SlotTypography } from '$stylist/typography/interface/slot/typography';
import { formatTime } from '$stylist/video/function/script/format-time';
import type { RecipeVideoPlayer } from '$stylist/video/interface/recipe/video-player';

type RestProps = Omit<HTMLAttributes<HTMLDivElement>, 'class'> & SlotThemeBorder & SlotTypography;

export function createVideoPlayerState(getProps: () => RecipeVideoPlayer) {
	const props = $derived(getProps());
	let videoRef = $state<HTMLVideoElement | null>(null);
	let isPlaying = $state(false);
	let isMuted = $derived(props.muted ?? false);
	let currentTime = $state(0);
	let duration = $state(0);
	let volume = $state(1.0);
	let playbackRate = $state(1);

	const src = $derived(props.src);
	const poster = $derived(props.poster);
	const title = $derived(props.title);
	const width = $derived(props.width);
	const height = $derived(props.height);
	const showControls = $derived(props.showControls ?? true);
	const autoPlay = $derived(props.autoPlay ?? false);
	const loop = $derived(props.loop ?? false);
	const frameRate = $derived(props.frameRate ?? 30);
	const start = $derived(Math.max(0, props.start ?? 0));
	const end = $derived(Math.min(props.end ?? Infinity, duration || Infinity));
	const hostClass = $derived(props.class ?? '');
	const videoClass = $derived(props.videoClass ?? '');
	const controlsClass = $derived(props.controlsClass ?? '');

	const hostClasses = $derived(`video-player ${hostClass}`.trim());
	const hostStyle = $derived(
		`${width == null ? 'width: 100%;' : `width: ${width}px;`}${height == null ? '' : ` height: ${height}px;`}`
	);

	const restProps = $derived.by(() => {
		const {
			class: _class,
			src: _src,
			poster: _poster,
			title: _title,
			width: _width,
			height: _height,
			showControls: _showControls,
			autoPlay: _autoPlay,
			loop: _loop,
			muted: _muted,
			videoClass: _videoClass,
			controlsClass: _controlsClass,
			frameRate: _frameRate,
			start: _start,
			end: _end,
			...rest
		} = props;
		return rest as RestProps;
	});

	function play() {
		if (!videoRef) return;
		if (videoRef.currentTime < start || videoRef.currentTime >= end) seek(start);
		// Rejected when the browser blocks autoplay or a pause comes first; events keep the state true.
		void videoRef.play()?.catch(() => {});
	}

	function togglePlay() {
		if (isPlaying) videoRef?.pause();
		else play();
	}

	function toggleMute() {
		if (videoRef) videoRef.muted = !videoRef.muted;
		isMuted = !isMuted;
	}

	function seek(time: number) {
		if (!videoRef) return;
		videoRef.currentTime = Math.max(start, Math.min(time, end));
		currentTime = videoRef.currentTime;
	}

	function stepFrame(step: number) {
		if (!videoRef) return;
		videoRef.pause();
		seek(videoRef.currentTime + step / frameRate);
	}

	function handlePlay() {
		isPlaying = true;
	}

	function handlePause() {
		isPlaying = false;
	}

	/** `ended` and the end of a `start`-`end` range behave alike; `loop` returns to the start. */
	function handleEnd() {
		if (loop) {
			seek(start);
			play();
		} else {
			videoRef?.pause();
			isPlaying = false;
		}
	}

	function handleLoadedMetadata() {
		if (!videoRef) return;
		duration = videoRef.duration;
		videoRef.playbackRate = playbackRate;
		if (start > 0) seek(start);
	}

	function handleTimeUpdate() {
		if (!videoRef) return;
		currentTime = videoRef.currentTime;
		if (isPlaying && !videoRef.ended && currentTime >= end) handleEnd();
	}

	function handleRateChange(e: Event) {
		playbackRate = parseFloat((e.target as HTMLSelectElement).value);
		if (videoRef) videoRef.playbackRate = playbackRate;
	}

	function handleVolumeChange(e: Event) {
		const target = e.target as HTMLInputElement;
		const newVolume = parseFloat(target.value);
		if (videoRef) {
			videoRef.volume = newVolume;
			volume = newVolume;
			if (newVolume === 0) {
				isMuted = true;
				videoRef.muted = true;
			} else if (isMuted) {
				isMuted = false;
				videoRef.muted = false;
			}
		}
	}

	function handleProgressChange(e: Event) {
		const target = e.target as HTMLInputElement;
		seek(parseFloat(target.value));
	}

	function reloadVideo() {
		if (videoRef) {
			videoRef.load();
			currentTime = start;
		}
	}

	return {
		get videoRef() {
			return videoRef;
		},
		set videoRef(val: HTMLVideoElement | null) {
			videoRef = val;
		},
		get isPlaying() {
			return isPlaying;
		},
		get isMuted() {
			return isMuted;
		},
		get currentTime() {
			return currentTime;
		},
		get duration() {
			return duration;
		},
		/** The browser repeats a whole file without a gap; a range is repeated by `handleEnd`. */
		get nativeLoop() {
			return loop && start === 0 && props.end === undefined;
		},
		get start() {
			return start;
		},
		get end() {
			return Number.isFinite(end) ? end : 100;
		},
		get playbackRate() {
			return playbackRate;
		},
		get volume() {
			return volume;
		},
		get src() {
			return src;
		},
		get poster() {
			return poster;
		},
		get title() {
			return title;
		},
		get width() {
			return width;
		},
		get height() {
			return height;
		},
		get showControls() {
			return showControls;
		},
		get autoPlay() {
			return autoPlay;
		},
		get hostClasses() {
			return hostClasses;
		},
		get hostStyle() {
			return hostStyle;
		},
		get videoClass() {
			return videoClass;
		},
		get controlsClass() {
			return controlsClass;
		},
		get restProps() {
			return restProps;
		},
		togglePlay,
		stepFrame,
		handlePlay,
		handlePause,
		handleEnd,
		handleRateChange,
		toggleMute,
		handleLoadedMetadata,
		handleTimeUpdate,
		handleVolumeChange,
		handleProgressChange,
		reloadVideo,
		formatTime
	};
}
