import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { DatabaseTable } from '$stylist/table/type/object/database-table';

export interface RecipeDatabaseExplorer extends ComputeIntersectAll<
	[
		{
			tables?: DatabaseTable[];
			/** JSON endpoint returning { tables: DatabaseTable[] }. */
			src?: string;
			title?: string;
			/** Hide the heading when the host viewer already identifies the page. */
			showTitle?: boolean;
			/** Fit the viewer height and scroll the table and sidebar independently. */
			fill?: boolean;
			initialTable?: string;
			/** Rows per page when a table opens; defaults to 50. */
			pageSize?: number;
			groups?: Readonly<Record<string, string>>;
			class?: string;
		}
	]
> {}
