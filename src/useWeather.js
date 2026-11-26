import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchWeather } from './weatherApi'

const REFRESH_MS = 60_000 // actualisation automatique toutes les 60 s

export function useWeather(city) {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [updatedAt, setUpdatedAt] = useState(null)
  const timerRef = useRef(null)

  const load = useCallback(
    async (silent = false) => {
      if (!city) return
      if (!silent) setLoading(true)
      try {
        const data = await fetchWeather(city)
        setWeather(data)
        setUpdatedAt(new Date())
        setError(null)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    },
    [city]
  )

  // Chargement initial + polling automatique
  useEffect(() => {
    if (!city) return
    setWeather(null)
    load(false)
    timerRef.current = setInterval(() => load(true), REFRESH_MS)
    return () => clearInterval(timerRef.current)
  }, [city, load])

  // Rafraîchissement manuel
  const refresh = useCallback(() => load(true), [load])

  return { weather, loading, error, updatedAt, refresh, refreshMs: REFRESH_MS }
}
