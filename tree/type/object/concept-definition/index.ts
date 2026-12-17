import type { ConceptText } from '$stylist/tree/type/record/concept-text';
import type { ConceptProperty } from '$stylist/tree/type/object/concept-property';

/** A `concept_definition` row with the properties linked to it. */
export type ConceptDefinition = {
	id: string | number;
	text: ConceptText;
	properties?: ConceptProperty[];
};
