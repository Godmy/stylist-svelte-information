import { describe, expect, it } from 'vitest';
import { treeText } from '$stylist/tree/function/script/tree-text';

describe('treeText', () => {
	it('draws every level with guides, ids only', () => {
		expect(
			treeText([
				{
					id: 'substance',
					label: 'Вещество',
					children: [
						{ id: 'liquid', label: 'Жидкость', children: [{ id: 'water', label: 'Вода' }] },
						{ id: 'solid', label: 'Твёрдое тело' }
					]
				},
				{ id: 'organization', label: 'Организация' }
			])
		).toBe(
			['substance', '├─ liquid', '│  └─ water', '└─ solid', 'organization'].join('\n')
		);
	});

	it('is empty for no nodes', () => {
		expect(treeText([])).toBe('');
	});
});
