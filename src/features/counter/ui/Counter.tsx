import { Minus, Plus, RotateCcw } from 'lucide-react'
import useLocalStorage from '../../../shared/hooks/useLocalStorage'
import Button from '../../../shared/ui/Button'
import Input from '../../../shared/ui/Input'

interface CounterProps {
	amount: number
	onChange: (newValue: number) => void
}

export default function Counter({ amount, onChange }: CounterProps) {
	const [step, setStep] = useLocalStorage('counter-step', 1)

	const handleStepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newValue = Number(e.target.value)
		setStep(newValue || 1)
	}

	const handleReset = () => {
		onChange(0)
		setStep(1)
	}

	return (
		<div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
			<h1 className="text-xl font-bold mb-6 flex items-center gap-2">
				Управление портфелем
			</h1>

			<div className="mb-6 flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl">
				<span className="text-sm font-medium text-slate-500">
					Шаг изменения:
				</span>
				<Input
					type="number"
					value={step}
					onChange={handleStepChange}
					className="w-24 text-center font-bold"
				/>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-8">
				<Button
					onClick={() => onChange(amount + step)}
					className="bg-emerald-500 hover:bg-emerald-600 text-white border-none h-12"
				>
					<div className="flex items-center justify-center gap-2">
						<Plus
							size={18}
							strokeWidth={3}
						/>
						<span className="font-bold">{step}</span>
					</div>
				</Button>

				<Button
					onClick={() => onChange(amount - step)}
					disabled={amount - step < 0}
					className="bg-red-500 hover:bg-red-600 text-white border-none h-12 disabled:opacity-30"
				>
					<div className="flex items-center justify-center gap-2">
						<Minus
							size={18}
							strokeWidth={3}
						/>
						<span className="font-bold">{step}</span>
					</div>
				</Button>

				<Button
					onClick={handleReset}
					variant="outline"
					className="h-12 border-2"
				>
					<div className="flex items-center justify-center gap-2">
						<RotateCcw size={18} />
						<span>Сброс</span>
					</div>
				</Button>
			</div>

			<div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
				<span className="text-slate-500">Всего в портфеле:</span>
				<span className="text-3xl font-black text-blue-600 dark:text-blue-400">
					{amount}{' '}
					<span className="text-sm font-normal text-slate-400">шт.</span>
				</span>
			</div>
		</div>
	)
}
