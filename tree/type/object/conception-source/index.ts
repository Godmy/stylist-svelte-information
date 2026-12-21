import type { ConceptRecord } from '$stylist/tree/type/object/concept-record';

/**
 * One page of the conception page: a table shown as a concept tree. `src` answers
 * `{ concepts: ConceptRecord[] }`; `concepts` are shown while it loads or when it fails.
 */
export type ConceptionSource = {
	id: string;
	/** Caption of the page in the toolbar, e.g. `Translation · concept`. */
	title: string;
	/** Database the table lives in, e.g. `translation`. */
	database?: string;
	/** Table the tree is read from, e.g. `concept`. */
	table?: string;
	src?: string;
	concepts?: ConceptRecord[];
};
