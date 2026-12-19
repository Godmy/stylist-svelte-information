import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const CONTENT_ARTICLE_READER_MESSAGE = {
	id: 'content/component/organism/article-reader',
	role: {
		openImage: 'aria-label',
		openNamedImage: 'aria-label',
		photo: 'label',
		author: 'label',
		contents: 'aria-label',
		inArticle: 'title',
		links: 'aria-label'
	},
	text: {
		en: {
			openImage: 'Open image',
			openNamedImage: 'Open image: {name}',
			photo: 'Photo:',
			author: 'author',
			contents: 'Article contents',
			inArticle: 'In this article',
			links: 'Other sections'
		},
		ru: {
			openImage: 'Открыть изображение',
			openNamedImage: 'Открыть изображение: {name}',
			photo: 'Фото:',
			author: 'автор',
			contents: 'Содержание статьи',
			inArticle: 'В этой статье',
			links: 'Другие разделы'
		}
	}
} as const satisfies MessageCatalog;
