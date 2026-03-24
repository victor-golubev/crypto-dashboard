import { useEffect, useState } from 'react'

export default function useLocalStorage<T>(key: string, defaultValue: T) {
	const [value, setValue] = useState(() => {
		const saved = localStorage.getItem(key)
		return saved ? JSON.parse(saved) : defaultValue
	})

	useEffect(() => {
		localStorage.setItem(key, JSON.stringify(value))
	}, [key, value])

	return [value, setValue] as const
}
