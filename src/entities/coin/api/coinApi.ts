import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

interface Coin {
	id: string
	symbol: string
	name: string
	current_price: number
	image: string
}

interface CoinDetail {
	id: string
	symbol: string
	name: string
	current_price: number
	image: {
		small: string
		large: string
	}
	description: { en: string }
	market_data: MarketData
}

interface MarketData {
	current_price: { usd: number }
	price_change_percentage_24h: number
	market_cap: { usd: number }
}

interface ChartData {
	prices: [number, number][]
}

export const coinApi = createApi({
	reducerPath: 'coinApi',
	baseQuery: fetchBaseQuery({ baseUrl: 'https://api.coingecko.com/api/v3/' }),
	endpoints: builder => ({
		getCoins: builder.query<Coin[], void>({
			query: () =>
				'coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10'
		}),
		getCoinById: builder.query<CoinDetail, string>({
			query: id => `coins/${id}`
		}),
		getMarketChart: builder.query<ChartData, string>({
			query: id =>
				`coins/${id}/market_chart?vs_currency=usd&days=7&interval=daily`
		})
	})
})

export const { useGetCoinsQuery, useGetCoinByIdQuery, useGetMarketChartQuery } =
	coinApi
