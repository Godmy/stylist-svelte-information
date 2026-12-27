/** One row of a text list with a number on the right. */
export interface SlotTextNumber {
	id: string;
	text: string;
	number?: number;
	/** Native tooltip, for example the full address. */
	title?: string;
}
