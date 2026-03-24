import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ThemeSwitcher } from './ThemeSwitcher'

interface MainLayoutProps {
	children: ReactNode
}

export const MainLayout = ({ children }: MainLayoutProps) => {
	return (
		<div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
			<header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
				<div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
					<div className="flex items-center gap-8">
						<Link
							to="/"
							className="text-xl font-black tracking-tighter text-blue-600 dark:text-blue-400 hover:opacity-80 transition-opacity"
						>
							CRYPTON
						</Link>
						<nav className="hidden md:flex items-center gap-6">
							<Link
								to="/"
								className="text-sm font-medium hover:text-blue-500 transition-colors"
							>
								Главная
							</Link>
							<Link
								to="/coins"
								className="text-sm font-medium hover:text-blue-500 transition-colors"
							>
								Монеты
							</Link>
						</nav>
					</div>

					<div className="flex items-center gap-4">
						<ThemeSwitcher />
					</div>
				</div>
			</header>

			<main className="max-w-5xl mx-auto px-4 py-8 md:py-12">{children}</main>

			<footer className="border-t border-slate-200 dark:border-slate-800 py-8 mt-auto">
				<div className="max-w-5xl mx-auto px-4 text-center text-sm text-slate-500">
					© {new Date().getFullYear()} Crypton Dashboard.
				</div>
			</footer>
		</div>
	)
}
