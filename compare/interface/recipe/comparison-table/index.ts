import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
import type { ComparisonTableFeature } from '$stylist/compare/type/object/comparison-table-feature';
import type { ComparisonTableProduct } from '$stylist/compare/type/object/comparison-table-product';

export interface RecipeComparisonTable extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	features: ComparisonTableFeature[];
	products: ComparisonTableProduct[];
	featureColumnLabel?: string;
	showHeader?: boolean;
	showDescription?: boolean;
	class?: string;
	headerClass?: string;
	featureClass?: string;
	productClass?: string;
	valueClass?: string;
	primaryProductClass?: string;
}
