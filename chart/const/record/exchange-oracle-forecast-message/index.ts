import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ExchangeOracleForecast; zone and legend texts are content, overridden by labels. */
export const CHART_EXCHANGE_ORACLE_FORECAST_MESSAGE = {
	id: 'chart/component/organism/exchange-oracle-forecast',
	role: {
		label: 'aria-label',
		chart: 'aria-label',
		quoteZone: 'value',
		oracleZone: 'value',
		quote: 'value',
		corridor: 'value',
		core: 'value',
		consensus: 'value'
	},
	text: {
		en: {
			label: 'Exchange oracle forecast',
			chart: 'Exchange quote and oracle forecast',
			quoteZone: 'Exchange quote',
			oracleZone: 'Wideband oracle',
			quote: 'Exchange quote',
			corridor: 'Oracle corridor',
			core: 'Core variants',
			consensus: 'Expert consensus'
		},
		ru: {
			label: 'Прогноз биржевого оракула',
			chart: 'Биржевая котировка и прогноз оракула',
			quoteZone: 'Биржевая котировка',
			oracleZone: 'Широкополосный оракул',
			quote: 'Биржевая котировка',
			corridor: 'Коридор оракула',
			core: 'Основные варианты',
			consensus: 'Консенсус экспертов'
		}
	}
} as const satisfies MessageCatalog;
