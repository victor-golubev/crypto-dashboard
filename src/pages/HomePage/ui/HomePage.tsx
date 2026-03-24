import { CoinList } from '../../../features/CoinList/CoinList'
import Counter from '../../../features/counter/ui/Counter'
import useLocalStorage from '../../../shared/hooks/useLocalStorage'

export const HomePage = () => {
	const [amount, setAmount] = useLocalStorage('portfolio-amount', 0)

	return (
		<div className="space-y-12">
			<header className="text-center md:text-left space-y-2">
				<h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">
					Crypto Portfolio <span className="text-blue-600">Tool</span>
				</h1>
				<p className="text-slate-500 dark:text-slate-400 font-medium">
					Управляйте своими активами и следите за рынком в реальном времени.
				</p>
			</header>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
				<section className="lg:col-span-1 sticky top-24">
					<Counter
						amount={amount}
						onChange={setAmount}
					/>
					<div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/30">
						<p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
							💡 Данные сохраняются локально в вашем браузере. Вы не потеряете
							прогресс при перезагрузке.
						</p>
					</div>
				</section>

				<section className="lg:col-span-2 bg-transparent">
					<div className="flex items-center justify-between mb-6">
						<h2 className="text-2xl font-bold">Топ монет</h2>
						<div className="h-px flex-1 bg-slate-200 dark:bg-slate-800 mx-4 hidden sm:block"></div>
					</div>
					<CoinList amount={amount} />
				</section>
			</div>
		</div>
	)
}
