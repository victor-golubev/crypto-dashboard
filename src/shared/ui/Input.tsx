interface InputProps {
	type: 'number' | 'text'
	placeholder?: string
	value: number | string
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
	className?: string
}

export default function Input({
	type,
	placeholder,
	value,
	onChange,
	className = ''
}: InputProps) {
	const baseStyles = `
    px-4 py-2 
    bg-white dark:bg-slate-900 
    border border-slate-200 dark:border-slate-800 
    rounded-xl shadow-sm 
    text-slate-900 dark:text-slate-100
    placeholder:text-slate-400 dark:placeholder:text-slate-600
    focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 
    transition-all duration-200
    disabled:opacity-50 disabled:cursor-not-allowed
  `

	return (
		<input
			type={type}
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			className={`${baseStyles.replace(/\s+/g, ' ').trim()} ${className}`}
			inputMode={type === 'number' ? 'decimal' : 'text'}
		/>
	)
}
