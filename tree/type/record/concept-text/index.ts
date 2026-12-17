/** Language columns of a concept table row: locale code (`ru`, `en`, …) → text, empty when untranslated. */
export type ConceptText = Partial<Record<string, string | null>>;
