import type { TableSchema } from '$stylist/table/type/object/table';

/** A bounded table snapshot supplied by a database adapter. */
export type DatabaseTable = {
	name: string;
	schema: TableSchema<Record<string, unknown>>;
	rows: Record<string, unknown>[];
	rowCount: number;
	hasSoftDelete: boolean;
};
