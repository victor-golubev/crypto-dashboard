import { configureStore } from '@reduxjs/toolkit'
import { coinApi } from '../entities/coin/api/coinApi'

export const store = configureStore({
	reducer: {
		[coinApi.reducerPath]: coinApi.reducer
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(coinApi.middleware)
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
