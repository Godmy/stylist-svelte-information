import type { ConceptText } from '$stylist/tree/type/record/concept-text';
import type { ConceptProperty } from '$stylist/tree/type/object/concept-property';
import type { ConceptDefinition } from '$stylist/tree/type/object/concept-definition';

/**
 * One concept as the concept tables store it: `concept` (id, parent_id), its `concept_name`,
 * `concept_definition` rows and the `concept_property` rows linked to the name or a definition.
 */
export type ConceptRecord = {
	id: string;
	parentId?: string | null;
	/** Order among the children of one parent: the previous and next sibling ids. */
	prev?: string | null;
	next?: string | null;
	name?: ConceptText;
	nameProperties?: ConceptProperty[];
	definitions?: ConceptDefinition[];
	/** Rows closed with `deleted_at` are not shown. */
	deletedAt?: string | null;
};
