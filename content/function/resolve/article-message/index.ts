import { CONTENT_ARTICLE_BLOCK_MESSAGE } from '$stylist/content/const/record/article-block-message';
import { resolveMessage } from '$stylist/localization/function/resolve/message';
import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { MessageValue } from '$stylist/localization/type/alias/message-value';

/** Pure article-model messages; the default preserves existing Russian function consumers. */
export function resolveArticleMessage(
	key: keyof typeof CONTENT_ARTICLE_BLOCK_MESSAGE.text.en,
	locale: LocaleCode = 'ru',
	values?: Record<string, string | number>,
	overrides?: ReadonlyMap<string, MessageValue>
) {
	return resolveMessage({
		catalog: CONTENT_ARTICLE_BLOCK_MESSAGE,
		key,
		locale,
		fallback: 'en',
		values,
		overrides
	});
}
