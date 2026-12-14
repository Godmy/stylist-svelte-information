import type { ImageAttribution } from '$stylist/image/type/object/image-attribution';
export type CreditedImage = {
	src: string;
	width: number;
	height: number;
	alt: string;
	/** Lighter copies of `src` for phones and desktops (`<url> <width>w, …`); `src` stays the full-size picture a click opens. */
	srcset?: string;
	credit?: ImageAttribution;
};
