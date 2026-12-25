import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import NotificationCenter from '$stylist/notification/component/organism/notification-center/index.svelte';
import ErrorMessage from '$stylist/notification/component/atom/error-message/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([
		[
			LOCALIZATION_LOCALE_CONTEXT,
			{ ...ManagerLocaleContext.DEFAULT, locale: 'ru', timeZone: 'UTC' }
		]
	]);

describe('notification localization', () => {
	it('speaks English without a provider and Russian inside one', () => {
		const props = { notifications: [], onMarkAllRead: () => {}, onFetchMore: () => {} };
		const en = render(NotificationCenter, { props });
		expect(en.container.textContent).toContain('Notification Center');
		expect(en.container.textContent).toContain('No notifications yet.');
		cleanup();

		const view = render(NotificationCenter, { props, context: ru() });
		expect(view.container.textContent).toContain('Центр уведомлений');
		expect(view.container.textContent).toContain('Уведомлений пока нет.');
		expect(view.container.textContent).toContain('Загрузить ещё');
	});

	it('lets the text prop win over the catalog', () => {
		const view = render(ErrorMessage, {
			props: { error: new Error(''), text: 'Сбой оплаты', onRetry: () => {} },
			context: ru()
		});
		expect(view.container.textContent).toContain('Сбой оплаты');
		expect(view.container.textContent).toContain('Произошла неизвестная ошибка');
		expect(view.getByRole('button').getAttribute('aria-label')).toBe('Повторить действие');
	});
});
