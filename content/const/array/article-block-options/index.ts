import type { ArticleBlock } from '$stylist/content/type/alias/article-block';
import { CONTENT_ARTICLE_BLOCK_MESSAGE } from '$stylist/content/const/record/article-block-message';
export const ARTICLE_BLOCK_OPTIONS = [
	{ type: 'paragraph', label: CONTENT_ARTICLE_BLOCK_MESSAGE.text.ru.paragraph },
	{ type: 'heading', label: CONTENT_ARTICLE_BLOCK_MESSAGE.text.ru.heading },
	{ type: 'photos', label: CONTENT_ARTICLE_BLOCK_MESSAGE.text.ru.photos },
	{ type: 'list', label: CONTENT_ARTICLE_BLOCK_MESSAGE.text.ru.list },
	{ type: 'note', label: CONTENT_ARTICLE_BLOCK_MESSAGE.text.ru.note },
	{ type: 'table', label: CONTENT_ARTICLE_BLOCK_MESSAGE.text.ru.table },
	{ type: 'comparison', label: CONTENT_ARTICLE_BLOCK_MESSAGE.text.ru.comparison }
] satisfies { type: ArticleBlock['type']; label: string }[];
