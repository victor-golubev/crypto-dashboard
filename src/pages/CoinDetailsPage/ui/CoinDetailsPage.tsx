import { ArrowLeft, Globe, TrendingDown, TrendingUp } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useGetCoinByIdQuery } from '../../../entities/coin/api/coinApi'
import { CoinChart } from '../../../features/CoinChart/CoinChart'
import Button from '../../../shared/ui/Button'

export const CoinDetailsPage = () => {
	const { id } = useParams<{ id: string }>()
	const navigate = useNavigate()

	const { data: coin, isLoading, isError } = useGetCoinByIdQuery(id || '')

	if (isLoading)
		return (
			<div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
				<div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
				<p className="text-slate-500 font-medium">Загружаем детали {id}...</p>
			</div>
		)

	if (isError)
		return (
			<div className="max-w-xl mx-auto mt-20 p-8 text-center bg-red-50 dark:bg-red-900/10 rounded-3xl border border-red-100 dark:border-red-900/20">
				<h2 className="text-red-600 dark:text-red-400 font-bold text-xl">
					Упс! Данные не найдены
				</h2>
				<Button
					className="mt-4"
					onClick={() => navigate('/coins')}
				>
					Вернуться к списку
				</Button>
			</div>
		)

	const priceChange = coin?.market_data.price_change_percentage_24h || 0
	const isPositive = priceChange > 0

	return (
		<div className="max-w-5xl mx-auto space-y-8 pb-20">
			{/* Навигация и заголовок */}
			<div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
				<Button
					variant="outline"
					onClick={() => navigate(-1)}
					className="w-fit border-2 hover:bg-slate-100 dark:hover:bg-slate-800"
				>
					<ArrowLeft
						size={18}
						className="mr-2"
					/>{' '}
					Назад
				</Button>

				<div className="flex items-center gap-4">
					<img
						src={coin?.image.large}
						alt={coin?.name}
						className="w-14 h-14 object-contain shadow-lg rounded-full"
					/>
					<div>
						<h1 className="text-4xl font-black tracking-tighter dark:text-white">
							{coin?.name}
						</h1>
						<span className="text-slate-400 font-mono font-bold uppercase tracking-widest">
							{coin?.symbol}
						</span>
					</div>
				</div>
			</div>

			{/* Сетка с показателями */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
					<p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
						Текущая цена
					</p>
					<div className="flex items-end gap-3">
						<span className="text-4xl font-mono font-bold text-slate-900 dark:text-white">
							${coin?.market_data.current_price.usd.toLocaleString()}
						</span>
						<div
							className={`flex items-center mb-1 font-bold ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}
						>
							{isPositive ? (
								<TrendingUp size={16} />
							) : (
								<TrendingDown size={16} />
							)}
							<span className="ml-1">{Math.abs(priceChange).toFixed(2)}%</span>
						</div>
					</div>
				</div>

				<div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm text-right md:text-left">
					<p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
						Капитализация
					</p>
					<p className="text-2xl font-mono font-bold text-slate-700 dark:text-slate-300">
						${coin?.market_data.market_cap.usd.toLocaleString()}
					</p>
				</div>
			</div>

			{/* График */}
			<div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
				<div className="flex items-center justify-between mb-8">
					<h2 className="text-xl font-bold dark:text-white">
						Динамика цены (7 дней)
					</h2>
					<div className="flex gap-2">
						<div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
						<span className="text-xs text-slate-400 font-medium">
							Real-time data
						</span>
					</div>
				</div>
				<div className="h-[350px] w-full">
					<CoinChart id={id!} />
				</div>
			</div>

			<div className="p-8 bg-slate-50 bg-white dark:bg-slate-900/50 rounded-3xl border border-slate-200/50 dark:border-slate-800 shadow-sm">
				<div className="flex items-center gap-2 mb-6">
					<Globe
						className="text-blue-500"
						size={20}
					/>
					<h2 className="text-xl font-bold dark:text-white">О проекте</h2>
				</div>
				<div
					className="text-slate-600 dark:text-slate-400 leading-relaxed space-y-4 text-sm md:text-base
                     [&_a]:text-blue-500 [&_a]:font-bold [&_a]:no-underline hover:[&_a]:underline
                     [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-slate-800 dark:[&_h3]:text-slate-200
                     [&_p]:mb-4"
					dangerouslySetInnerHTML={{
						__html: coin?.description.en || 'Описание отсутствует'
					}}
				/>
			</div>
		</div>
	)
}
