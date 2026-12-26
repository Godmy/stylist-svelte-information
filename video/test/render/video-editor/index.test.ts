import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import VideoClipStrip from '$stylist/video/component/molecule/video-clip-strip/index.svelte';
import VideoEditor from '$stylist/video/component/organism/video-editor/index.svelte';
import { VIDEO_PROJECT_DEMO } from '$stylist/video/const/preset/video-project-demo';

afterEach(cleanup);

describe('VideoEditor', () => {
	it('starts empty and names a file it cannot read', async () => {
		const view = render(VideoEditor);
		expect(view.getByText('Add one or more videos to start editing')).toBeTruthy();
		expect(view.queryByText('Export MP4')).toBeNull();
		const input = view.container.querySelector('input[type=file]')!;
		Object.defineProperty(input, 'files', { value: [new File(['not a video'], 'notes.txt')] });
		await fireEvent.change(input);
		await vi.waitFor(() => expect(view.getByRole('alert').textContent).toContain('notes.txt'), {
			timeout: 5000
		});
	});
});

describe('VideoClipStrip', () => {
	it('marks the selection and reports a click', async () => {
		const onselect = vi.fn();
		const view = render(VideoClipStrip, {
			props: { project: VIDEO_PROJECT_DEMO, selectedId: 'two', onselect }
		});
		const buttons = view.getAllByRole('button');
		expect(buttons.map((node) => node.getAttribute('aria-pressed'))).toEqual([
			'false',
			'true',
			'false'
		]);
		await fireEvent.click(buttons[2]);
		expect(onselect).toHaveBeenCalledWith('three');
	});
});
