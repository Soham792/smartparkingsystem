"use client"

import { useEffect, useState } from "react"
import { rtdb } from "@/lib/firebase"
import { onValue, ref } from "firebase/database"

export function useRealtimeValue<T = unknown>(path: string) {
	const [data, setData] = useState<T | null>(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string>("")

	useEffect(() => {
		if (!path) return
		setLoading(true)
		setError("")
		const r = ref(rtdb, path)
		const unsubscribe = onValue(
			r,
			(snapshot) => {
				setData((snapshot.val() ?? null) as T | null)
				setLoading(false)
			},
			(err) => {
				setError(err.message || "Failed to load data")
				setLoading(false)
			}
		)
		return () => unsubscribe()
	}, [path])

	return { data, loading, error }
}
