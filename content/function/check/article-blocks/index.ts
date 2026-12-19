import type { ArticleBlock } from '$stylist/content/type/alias/article-block';
import type { ArticleBlockProblem } from '$stylist/content/type/object/article-block-problem';
import { articleBlockLabel } from '$stylist/content/function/resolve/article-block-label';
import { articleHtmlText } from '$stylist/content/function/transform/article-plain-text';
import { resolveArticleMessage } from '$stylist/content/function/resolve/article-message';
import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { MessageValue } from '$stylist/localization/type/alias/message-value';
export function checkArticleBlocks(
	blocks: readonly ArticleBlock[],
	locale: LocaleCode = 'ru',
	overrides?: ReadonlyMap<string, MessageValue>
): ArticleBlockProblem[] {
	const list: ArticleBlockProblem[] = [];
	blocks.forEach((block, index) => {
		const name = resolveArticleMessage(
			'block',
			locale,
			{ number: index + 1, type: articleBlockLabel(block.type, locale, overrides).toLowerCase() },
			overrides
		);
		const problem =
			block.type === 'heading'
				? !block.text.trim() && 'emptyHeading'
				: block.type === 'paragraph' || block.type === 'note'
					? !articleHtmlText(block.html) && 'emptyText'
					: block.type === 'list'
						? !block.items.some((item) => articleHtmlText(item)) && 'emptyItems'
						: block.type === 'photos'
							? !block.photos.length && 'emptyPhotos'
							: block.type === 'comparison'
								? block.columns.some(
										(column) =>
											!column.title.trim() || !column.items.some((item) => articleHtmlText(item))
									) && 'emptyColumns'
								: !block.head.some((cell) => cell.trim()) && 'emptyTable';
		if (problem)
			list.push({
				text: `${name}: ${resolveArticleMessage(problem, locale, undefined, overrides)}`,
				index
			});
	});
	return list;
}
