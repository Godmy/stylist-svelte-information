import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { ManagerVideoPreview } from '$stylist/video/class/manager/video-preview';
import VideoPreview from '$stylist/video/component/molecule/video-preview/index.svelte';
import { VIDEO_PROJECT_DEMO } from '$stylist/video/const/preset/video-project-demo';

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
});

describe('VideoPreview', () => {
	it('seeks when the time changes and reloads only for another project', async () => {
		const update = vi.spyOn(ManagerVideoPreview.prototype, 'update').mockReturnValue();
		const seek = vi.spyOn(ManagerVideoPreview.prototype, 'seek').mockReturnValue();
		const files = new Map<string, Blob>();
		const view = render(VideoPreview, { props: { project: VIDEO_PROJECT_DEMO, files, time: 0 } });
		expect(update).toHaveBeenCalledTimes(1);
		await view.rerender({ time: 2 });
		expect(seek).toHaveBeenLastCalledWith(2);
		expect(update).toHaveBeenCalledTimes(1);
		await view.rerender({ project: { ...VIDEO_PROJECT_DEMO, fps: 25 } });
		expect(update).toHaveBeenCalledTimes(2);
	});
});
