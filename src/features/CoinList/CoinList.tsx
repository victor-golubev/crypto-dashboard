import { RefreshCw, Search, TrendingDown, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useGetCoinsQuery } from '../../entities/coin/api/coinApi'
import Button from '../../shared/ui/Button'
import Input from '../../shared/ui/Input'

interface CoinListProps {
	amount: number
}

export const CoinList = ({ amount }: CoinListProps) => {
	const { data: coins, isLoading, isError, refetch } = useGetCoinsQuery()
	const [searchQuery, setSearchQuery] = useState('')

	if (isLoading)
		return (
			<div className="text-center py-20 text-slate-500 animate-pulse">
				Анализируем рынок...
			</div>
		)

	if (isError)
		return (
			<div className="text-center py-10 p-6 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-2xl text-red-600 dark:text-red-400">
				<p className="font-bold">Ошибка API</p>
				<p className="text-sm opacity-80">
					Лимит запросов исчерпан. Попробуйте через минуту.
				</p>
			</div>
		)

	const filteredCoins = coins?.filter(
		coin =>
			coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
	)

	return (
		<div className="flex flex-col gap-6">
			<div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
				<div className="relative flex-1">
					<Search
						className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
						size={18}
					/>
					<Input
						type="text"
						placeholder="Поиск монеты (BTC, ETH...)"
						value={searchQuery}
						onChange={e => setSearchQuery(e.target.value)}
						className="pl-10 h-12 w-full"
					/>
				</div>
				<Button
					onClick={refetch}
					variant="outline"
					className="h-12 px-6 border-2"
				>
					<RefreshCw
						size={18}
						className="mr-2"
					/>
					Обновить
				</Button>
			</div>

			<div className="space-y-3">
				{filteredCoins?.map(coin => {
					const isPositive = (coin as any).price_change_percentage_24h > 0

					return (
						<Link
							key={coin.id}
							to={`/coins/${coin.id}`}
							className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/5 transition-all group shadow-sm"
						>
							<div className="flex items-center gap-4">
								<div className="w-12 h-12 p-2 bg-slate-50 dark:bg-slate-950 rounded-xl overflow-hidden">
									<img
										src={coin.image}
										alt={coin.name}
										className="w-full h-full object-contain group-hover:scale-110 transition-transform"
									/>
								</div>

								<div>
									<h3 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
										{coin.name}
									</h3>
									<div className="flex items-center gap-2">
										<span className="text-xs text-slate-400 uppercase font-bold bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
											{coin.symbol}
										</span>
										<span className="text-xs text-slate-500 font-medium">
											${coin.current_price.toLocaleString()}
										</span>
									</div>
								</div>
							</div>

							<div className="text-right">
								<div
									className={`flex items-center justify-end gap-1 font-black text-lg ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}
								>
									{isPositive ? (
										<TrendingUp size={16} />
									) : (
										<TrendingDown size={16} />
									)}
									<span>${(coin.current_price * amount).toLocaleString()}</span>
								</div>
								<p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
									{amount} UNITS
								</p>
							</div>
						</Link>
					)
				})}

				{filteredCoins?.length === 0 && (
					<div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
						<span className="text-4xl block mb-4">🔍</span>
						<p className="text-slate-500 dark:text-slate-400 font-medium">
							Такой монеты в нашей базе нет
						</p>
					</div>
				)}
			</div>
		</div>
	)
}
