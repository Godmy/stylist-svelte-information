import type { ConceptText } from '$stylist/tree/type/record/concept-text';

/** A `concept_property` row linked to a name or a definition through `concept_property_link`. */
export type ConceptProperty = {
	id: string | number;
	text: ConceptText;
};
