import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import VideoPlayer from '$stylist/video/component/molecule/video-player/index.svelte';
import VideoScene from '$stylist/video/component/molecule/video-scene/index.svelte';

const play = vi.fn(() => Promise.resolve());
const pause = vi.fn();

beforeEach(() => {
	vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(play);
	vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(pause);
});
afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	play.mockClear();
	pause.mockClear();
});

describe('VideoPlayer', () => {
	it('mutes the element and follows its play, pause and ended events', async () => {
		const view = render(VideoPlayer, { props: { src: 'a.mp4', muted: true } });
		const video = view.container.querySelector('video')!;
		expect(video.muted).toBe(true);
		await fireEvent.click(view.getByLabelText('Play'));
		expect(play).toHaveBeenCalledOnce();
		expect(view.queryByLabelText('Pause')).toBeNull();
		await fireEvent(video, new Event('play'));
		expect(view.getByLabelText('Pause')).toBeTruthy();
		await fireEvent(video, new Event('ended'));
		expect(view.getByLabelText('Play')).toBeTruthy();
	});

	it('stays inside its range, steps by a frame and stops at the end', async () => {
		const view = render(VideoPlayer, {
			props: { src: 'a.mp4', start: 2, end: 4, frameRate: 25 }
		});
		const video = view.container.querySelector('video')!;
		Object.defineProperty(video, 'duration', { value: 10 });
		await fireEvent(video, new Event('loadedmetadata'));
		expect(video.currentTime).toBe(2);
		await fireEvent.click(view.getByLabelText('Next frame'));
		expect(video.currentTime).toBeCloseTo(2.04);
		await fireEvent.click(view.getByLabelText('Previous frame'));
		await fireEvent.click(view.getByLabelText('Previous frame'));
		expect(video.currentTime).toBe(2);
		await fireEvent(video, new Event('play'));
		video.currentTime = 4.1;
		pause.mockClear();
		await fireEvent(video, new Event('timeupdate'));
		expect(pause).toHaveBeenCalled();
	});
});

describe('VideoScene', () => {
	it('stops and resumes with active', async () => {
		const view = render(VideoScene, { props: { src: 'a.mp4', active: true } });
		expect(play).toHaveBeenCalled();
		await view.rerender({ active: false });
		expect(pause).toHaveBeenCalled();
	});
});
