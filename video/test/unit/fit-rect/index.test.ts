import { describe, expect, it } from 'vitest';
import { resolveFitRect } from '$stylist/video/function/resolve/fit-rect';

describe('resolveFitRect', () => {
	it('covers a portrait box with a landscape source, cropping the sides', () => {
		expect(resolveFitRect(1600, 900, 450, 900, 'cover')).toEqual({
			x: -575,
			y: 0,
			width: 1600,
			height: 900
		});
	});

	it('contains a landscape source in a portrait box, letterboxing top and bottom', () => {
		const rect = resolveFitRect(1600, 900, 450, 900, 'contain');
		expect(rect.width).toBe(450);
		expect(rect.height).toBeCloseTo(253.125);
		expect(rect.y).toBeCloseTo(323.4375);
	});

	it('defaults to cover and returns an empty rect for empty sizes', () => {
		expect(resolveFitRect(100, 100, 200, 100)).toEqual({ x: 0, y: -50, width: 200, height: 200 });
		expect(resolveFitRect(0, 100, 200, 100)).toEqual({ x: 0, y: 0, width: 0, height: 0 });
	});
});
