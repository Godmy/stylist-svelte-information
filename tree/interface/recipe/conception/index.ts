import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { ConceptionSource } from '$stylist/tree/type/object/conception-source';

export interface RecipeConception extends ComputeIntersectAll<[HTMLAttributes<HTMLElement>]> {
	/** Pages to switch between: each one is a table shown as a concept tree. */
	sources?: readonly ConceptionSource[];
	/** URL answering `{ sources: ConceptionSource[] }`; its list replaces `sources` once loaded. */
	src?: string;
	/** Id of the page shown first; defaults to the first source. */
	source?: string;
	/** Called with the id of the page the user switched to. */
	onSourceChange?: (id: string) => void;
	/** Heading of the page. */
	heading?: string;
	/** Language column to show, e.g. `ru`. */
	locale?: string;
	/** Columns tried in order when `locale` is empty; then any filled column. */
	fallbackLocales?: readonly string[];
	/** Initial state of the toolbar switches. */
	showIds?: boolean;
	showDefinitions?: boolean;
	showProperties?: boolean;
	plainText?: boolean;
}
