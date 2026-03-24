import { Activity } from 'lucide-react'
import { CoinList } from '../../../features/CoinList/CoinList'

export const CoinsPage = () => {
	return (
		<div className="max-w-4xl mx-auto space-y-8">
			{/* Шапка страницы */}
			<header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-8">
				<div className="space-y-2">
					<div className="flex items-center gap-2 text-emerald-500 font-bold text-sm uppercase tracking-wider">
						<span className="relative flex h-2 w-2">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
							<span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
						</span>
						Live Market
					</div>
					<h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
						Рынок <span className="text-blue-600">Криптовалют</span>
					</h1>
					<p className="text-slate-500 dark:text-slate-400">
						Актуальные цены и капитализация топовых активов
					</p>
				</div>

				<div className="hidden lg:flex items-center gap-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
					<div className="flex items-center gap-3">
						<div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
							<Activity size={20} />
						</div>
						<div>
							<p className="text-[10px] uppercase font-bold text-slate-400">
								Статус
							</p>
							<p className="text-sm font-bold">Стабилен</p>
						</div>
					</div>
				</div>
			</header>

			<section className="dark:bg-transparent rounded-3xl">
				<CoinList amount={1} />
			</section>

			<p className="text-center text-xs text-slate-400 py-4">
				Данные предоставлены CoinGecko API. Обновление происходит автоматически.
			</p>
		</div>
	)
}
