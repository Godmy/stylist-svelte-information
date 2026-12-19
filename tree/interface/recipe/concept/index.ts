import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { RecipeTree } from '$stylist/tree/interface/recipe/tree';
import type { TreeNode } from '$stylist/tree/type/object/tree-node';
import type { ConceptRecord } from '$stylist/tree/type/object/concept-record';

export interface RecipeConcept extends ComputeIntersectAll<[Omit<RecipeTree, 'nodes'>]> {
	/** Rows of the concept tables; the hierarchy follows `parentId`. Takes precedence over `nodes`. */
	concepts?: ConceptRecord[];
	/**
	 * URL answering `{ concepts: ConceptRecord[] }`. Its rows replace `concepts` once loaded;
	 * while loading or when the request fails, `concepts` is shown.
	 */
	src?: string;
	/** Plain tree nodes, rendered as labels when `concepts` is not given. */
	nodes?: TreeNode[];
	/** Language column to show, e.g. `ru`. */
	locale?: string;
	/** Columns tried in order when `locale` is empty; then any filled column. */
	fallbackLocales?: readonly string[];
	/** Show definitions under each name. */
	showDefinitions?: boolean;
	/** Show properties of names and definitions as chips. */
	showProperties?: boolean;
	/** Show the concept id next to its name. */
	showIds?: boolean;
	/**
	 * Show the whole tree as plain text instead: one concept id per line at every depth, with
	 * tree guides, ready to copy.
	 */
	plainText?: boolean;
	/**
	 * Id of the concept whose children can be checked, e.g. `task-stage` to choose the task
	 * stages shown as Portfolio columns. Without it no checkboxes are shown.
	 */
	checkable?: string;
	/** Checked concept ids; with `checkedSrc` the loaded choice replaces it. */
	checked?: readonly string[];
	/** Called with the checked ids, in the order of the tree, after every change. */
	oncheck?: (ids: string[]) => void;
	/**
	 * URL of the stored choice: GET answers `{ checked }`, a change is sent as PUT `{ checked }`.
	 * `{project}` in it is replaced with the chosen project id.
	 */
	checkedSrc?: string;
	/** Projects with their own choice; a selector is shown when there are any. */
	projects?: readonly { id: string; label: string }[];
	/** Project chosen at first; defaults to the first of `projects`. */
	project?: string;
}
