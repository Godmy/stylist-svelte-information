import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const CONTENT_ARTICLE_BLOCK_MESSAGE = {
	id: 'content/const/record/article-block-message',
	role: {
		paragraph: 'label',
		heading: 'label',
		photos: 'label',
		list: 'label',
		note: 'label',
		table: 'label',
		comparison: 'label',
		pros: 'label',
		cons: 'label',
		block: 'label',
		emptyHeading: 'status',
		emptyText: 'status',
		emptyItems: 'status',
		emptyPhotos: 'status',
		emptyColumns: 'status',
		emptyTable: 'status'
	},
	text: {
		en: {
			paragraph: 'Paragraph',
			heading: 'Heading',
			photos: 'Photos',
			list: 'List',
			note: 'Callout',
			table: 'Table',
			comparison: 'Comparison',
			pros: 'Pros',
			cons: 'Cons',
			block: 'Block {number} ({type})',
			emptyHeading: 'empty heading',
			emptyText: 'empty text',
			emptyItems: 'no items',
			emptyPhotos: 'add a photo or delete the block',
			emptyColumns: 'each column needs a title and items',
			emptyTable: 'empty table header'
		},
		ru: {
			paragraph: 'Абзац',
			heading: 'Заголовок',
			photos: 'Фото',
			list: 'Список',
			note: 'Врезка',
			table: 'Таблица',
			comparison: 'Сравнение',
			pros: 'Плюсы',
			cons: 'Минусы',
			block: 'Блок {number} ({type})',
			emptyHeading: 'пустой заголовок',
			emptyText: 'пустой текст',
			emptyItems: 'нет пунктов',
			emptyPhotos: 'добавьте фото или удалите блок',
			emptyColumns: 'у каждой колонки нужны заголовок и пункты',
			emptyTable: 'пустая шапка таблицы'
		}
	}
} as const satisfies MessageCatalog;
