import { describe, expect, it } from 'vitest';
import { VIDEO_PROJECT_DEMO } from '$stylist/video/const/preset/video-project-demo';
import { VIDEO_PROJECT_EMPTY } from '$stylist/video/const/object/video-project-empty';
import { isVideoProject } from '$stylist/video/function/check/video-project';
import { resolveVideoDuration } from '$stylist/video/function/resolve/video-duration';
import { resolveVideoGain } from '$stylist/video/function/resolve/video-gain';
import { resolveVideoLayers } from '$stylist/video/function/resolve/video-layers';
import { resolveVideoPlacements } from '$stylist/video/function/resolve/video-placements';
import { transformVideoClipMove } from '$stylist/video/function/transform/video-clip-move';
import { transformVideoClipRemove } from '$stylist/video/function/transform/video-clip-remove';
import { transformVideoClipSplit } from '$stylist/video/function/transform/video-clip-split';
import { transformVideoClipTransition } from '$stylist/video/function/transform/video-clip-transition';
import { transformVideoClipTrim } from '$stylist/video/function/transform/video-clip-trim';
import { transformVideoSourceAppend } from '$stylist/video/function/transform/video-source-append';

const demo = VIDEO_PROJECT_DEMO;
const placements = resolveVideoPlacements(demo);

describe('video timeline', () => {
	it('lays clips end to end and overlaps them by the transition', () => {
		expect(placements.map(({ offset, fadeIn, fadeOut }) => [offset, fadeIn, fadeOut])).toEqual([
			[0, 0, 1],
			[5, 1, 0],
			[9, 0, 0]
		]);
		expect(resolveVideoDuration(placements)).toBe(12);
		expect(resolveVideoDuration([])).toBe(0);
	});

	it('limits a transition to half of the shorter clip', () => {
		const long = transformVideoClipTransition(demo, 'three', { kind: 'dissolve', duration: 10 });
		expect(resolveVideoPlacements(long)[2].fadeIn).toBe(1.5);
	});

	it('shows two layers with crossing levels inside a dissolve and one outside', () => {
		expect(resolveVideoLayers(placements, 5.25)).toEqual([
			{ clipId: 'one', sourceId: 'sea', time: 5.25, opacity: 1, gain: 0.75 },
			{ clipId: 'two', sourceId: 'city', time: 1.25, opacity: 0.25, gain: 0.25 }
		]);
		expect(resolveVideoLayers(placements, 9).map(({ clipId, time }) => [clipId, time])).toEqual([
			['three', 8]
		]);
		expect(resolveVideoLayers(placements, 12)).toEqual([]);
		expect(resolveVideoGain(placements[0], 6)).toBe(0);
	});
});

describe('video operations', () => {
	it('splits the clip under the playhead without changing the length', () => {
		const split = transformVideoClipSplit(demo, 7, 'new');
		expect(split.clips.map(({ id, start, end }) => [id, start, end])).toEqual([
			['one', 0, 6],
			['two', 1, 3],
			['new', 3, 5],
			['three', 8, 11]
		]);
		expect(split.clips[2].transition).toBeUndefined();
		expect(resolveVideoDuration(resolveVideoPlacements(split))).toBe(12);
	});

	it('does not split inside a transition, at an edge or past the end', () => {
		for (const time of [0, 5.5, 9, 12, 40])
			expect(transformVideoClipSplit(demo, time, 'new')).toBe(demo);
	});

	it('trims within the source and keeps one frame', () => {
		const edges = (value: { start?: number; end?: number }) => {
			const { start, end } = transformVideoClipTrim(demo, 'one', value).clips[0];
			return [start, end];
		};
		expect(edges({ start: 2 })).toEqual([2, 6]);
		expect(edges({ end: 99 })).toEqual([0, 12]);
		expect(edges({ start: -5 })).toEqual([0, 6]);
		expect(edges({ start: 9 })[0]).toBeCloseTo(6 - 1 / 30);
		expect(edges({ end: 0 })[1]).toBeCloseTo(1 / 30);
	});

	it('moves clips and stops at the ends', () => {
		const order = (step: number) =>
			transformVideoClipMove(demo, 'one', step).clips.map(({ id }) => id);
		expect(order(1)).toEqual(['two', 'one', 'three']);
		expect(order(9)).toEqual(['two', 'three', 'one']);
		expect(transformVideoClipMove(demo, 'one', -1)).toBe(demo);
	});

	it('removes a clip and only an unused source', () => {
		expect(transformVideoClipRemove(demo, 'one').sources).toHaveLength(2);
		expect(transformVideoClipRemove(demo, 'two').sources.map(({ id }) => id)).toEqual(['sea']);
	});

	it('takes an even frame size from the first source only', () => {
		const source = { id: 'a', name: 'a', duration: 2, width: 641, height: 359, hasAudio: false };
		const one = transformVideoSourceAppend(VIDEO_PROJECT_EMPTY, source, 'c1');
		expect([one.width, one.height]).toEqual([642, 360]);
		const two = transformVideoSourceAppend(one, { ...source, id: 'b', width: 100 }, 'c2');
		expect([two.width, two.clips.length]).toEqual([642, 2]);
	});
});

describe('isVideoProject', () => {
	it('accepts a project after a JSON round trip', () => {
		expect(isVideoProject(JSON.parse(JSON.stringify(demo)))).toBe(true);
		expect(isVideoProject(VIDEO_PROJECT_EMPTY)).toBe(true);
	});

	it('rejects malformed projects', () => {
		const clip = demo.clips[0];
		for (const bad of [
			null,
			'x',
			{},
			{ ...demo, fps: 0 },
			{ ...demo, clips: [null] },
			{ ...demo, clips: [clip, clip] },
			{ ...demo, clips: [{ ...clip, end: 13 }] },
			{ ...demo, clips: [{ ...clip, start: 7 }] },
			{ ...demo, clips: [{ ...clip, sourceId: 'none' }] },
			{ ...demo, clips: [{ ...clip, transition: { kind: 'spin', duration: 1 } }] }
		])
			expect(isVideoProject(bad)).toBe(false);
	});
});
