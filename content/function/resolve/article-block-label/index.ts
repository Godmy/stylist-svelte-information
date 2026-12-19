import { resolveArticleMessage } from '$stylist/content/function/resolve/article-message';
import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { MessageValue } from '$stylist/localization/type/alias/message-value';
import type { ArticleBlock } from '$stylist/content/type/alias/article-block';
export function articleBlockLabel(
	type: ArticleBlock['type'],
	locale: LocaleCode = 'ru',
	overrides?: ReadonlyMap<string, MessageValue>
) {
	return resolveArticleMessage(type, locale, undefined, overrides);
}
