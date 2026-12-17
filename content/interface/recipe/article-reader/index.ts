import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { BehaviorArticleReader } from '$stylist/content/interface/behavior/article-reader';
import type { Snippet } from 'svelte';
import type { ArticleDocument } from '$stylist/content/type/struct/article-document';
import type { ArticleBlock } from '$stylist/content/type/alias/article-block';
import type { CreditedImage } from '$stylist/image/type/object/credited-image';

export interface RecipeArticleReader extends ComputeIntersectAll<
	[
		{
			article: ArticleDocument;
			class?: string;
			/** CSS hooks, including --article-header-height for a fixed site header. */
			style?: string;
			eyebrow?: string;
			beforeTitle?: Snippet;
			/** Host content at the article's width right after the title and lead, before the hero photo and the reading column. */
			afterHeader?: Snippet;
			/** The host renders the title (h1 with id `section-1`) itself, e.g. in afterHeader; the header keeps the rest. */
			ownTitle?: boolean;
			afterArticle?: Snippet;
			/** Host content after a block of the reading column (block, its index), e.g. cards closing a section. */
			afterBlock?: Snippet<[ArticleBlock, number]>;
			/** Host content at the article's full width right after the reading column, before the links. */
			afterReading?: Snippet;
			contentsLabel?: string;
			linksLabel?: string;
			/** Optional archive credit; explicit image licence attribution always takes precedence. */
			photoCredit?: (image: CreditedImage) => string | undefined;
		},
		BehaviorArticleReader
	]
> {}
