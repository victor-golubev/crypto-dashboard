import { Sun, Moon } from 'lucide-react'
import { useEffect, useState } from 'react'

export const ThemeSwitcher = () => {
	const [isDark, setIsDark] = useState(localStorage.getItem('theme') === 'dark')

	useEffect(() => {
		if (isDark) {
			document.documentElement.classList.add('dark')
			localStorage.setItem('theme', 'dark')
		} else {
			document.documentElement.classList.remove('dark')
			localStorage.setItem('theme', 'light')
		}
	}, [isDark])

	return (
		<button
			onClick={() => setIsDark(!isDark)}
			className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-400 transition-colors"
		>
			{isDark ? <Sun size={20} /> : <Moon size={20} />}
		</button>
	)
}
