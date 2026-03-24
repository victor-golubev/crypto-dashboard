import {
	CartesianGrid,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis
} from 'recharts'
import { useGetMarketChartQuery } from '../../entities/coin/api/coinApi'

export const CoinChart = ({ id }: { id: string }) => {
	const { data, isLoading } = useGetMarketChartQuery(id)

	if (isLoading)
		return (
			<div className="h-[300px] flex items-center justify-center bg-slate-50 rounded-xl">
				Загрузка графика...
			</div>
		)

	// Трансформируем данные: [timestamp, price] -> { date, price }
	const formattedData = data?.prices.map(([timestamp, price]) => ({
		date: new Date(timestamp).toLocaleDateString('ru-RU', {
			day: 'numeric',
			month: 'short'
		}),
		price: Math.round(price)
	}))

	return (
		<div className="h-[300px] w-full mt-6">
			<ResponsiveContainer
				width="100%"
				height="100%"
			>
				<LineChart data={formattedData}>
					<CartesianGrid
						strokeDasharray="3 3"
						vertical={false}
						stroke="#f1f5f9"
					/>
					<XAxis
						dataKey="date"
						axisLine={false}
						tickLine={false}
						tick={{ fontSize: 12, fill: '#94a3b8' }}
					/>
					<YAxis
						hide={true}
						domain={['auto', 'auto']}
					/>
					<Tooltip
						contentStyle={{
							borderRadius: '12px',
							border: 'none',
							boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
							backgroundColor: 'white'
						}}
						formatter={(value: any) => {
							if (typeof value !== 'number') return [value, 'Цена']
							return [`$${value.toLocaleString()}`, 'Цена']
						}}
					/>
					<Line
						type="monotone"
						dataKey="price"
						stroke="#3b82f6"
						strokeWidth={3}
						dot={false}
						activeDot={{ r: 6, strokeWidth: 0 }}
					/>
				</LineChart>
			</ResponsiveContainer>
		</div>
	)
}
