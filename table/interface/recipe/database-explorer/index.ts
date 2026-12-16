import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { DatabaseTable } from '$stylist/table/type/object/database-table';

export interface RecipeDatabaseExplorer extends ComputeIntersectAll<
	[
		{
			tables?: DatabaseTable[];
			/** JSON endpoint returning { tables: DatabaseTable[] }. */
			src?: string;
			title?: string;
			initialTable?: string;
			groups?: Readonly<Record<string, string>>;
			class?: string;
		}
	]
> {}
