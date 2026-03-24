import type { ReactNode } from 'react'

interface ButtonProps {
	children: ReactNode
	onClick?: () => void
	disabled?: boolean
	variant?: 'primary' | 'outline' | 'danger' | 'ghost'
	className?: string
	type?: 'button' | 'submit' | 'reset'
}

export default function Button({
	children,
	onClick,
	disabled,
	variant = 'primary',
	className = '',
	type = 'button'
}: ButtonProps) {
	const baseStyles = `
    relative inline-flex items-center justify-center gap-2 
    px-5 py-2.5 rounded-xl font-bold
    transition-all duration-200 
    active:scale-95 
    disabled:opacity-40 disabled:pointer-events-none disabled:grayscale
    cursor-pointer
  `

	const variants = {
		primary: `
      bg-blue-600 dark:bg-blue-500 
      text-white 
      hover:bg-blue-700 dark:hover:bg-blue-600 
      shadow-lg shadow-blue-500/20 dark:shadow-blue-900/40
    `,
		outline: `
      bg-transparent 
      border-2 border-slate-200 dark:border-slate-800 
      text-slate-700 dark:text-slate-300 
      hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400
    `,
		danger: `
      bg-red-500 dark:bg-red-600 
      text-white 
      hover:bg-red-600 dark:hover:bg-red-700 
      shadow-lg shadow-red-500/20
    `,
		ghost: `
      bg-transparent 
      text-slate-500 dark:text-slate-400 
      hover:bg-slate-100 dark:hover:bg-slate-800
    `
	}

	return (
		<button
			type={type}
			onClick={onClick}
			disabled={disabled}
			className={`${baseStyles} ${variants[variant]} ${className}`}
		>
			{children}
		</button>
	)
}
