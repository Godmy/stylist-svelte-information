import type { RecipeDatabaseExplorer } from '$stylist/table/interface/recipe/database-explorer';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeDatabaseTables extends ComputeIntersectAll<[RecipeDatabaseExplorer]> {}
