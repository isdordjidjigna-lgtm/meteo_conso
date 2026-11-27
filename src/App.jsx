import { useEffect, useRef, useState } from 'react'
import { searchCities, weatherInfo } from './weatherApi'
import { useWeather } from './useWeather'
import WeatherIcon from './components/WeatherIcon'
import './App.css'

const DEFAULT_CITY = {
  name: 'Lomé',
  country: 'Togo',
  admin1: 'Maritime',
  latitude: 6.1725,
  longitude: 1.2314,
}

function formatTime(iso, timezone) {
  return new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: timezone,
  }).format(new Date(iso))
}

export default function App() {
  const [city, setCity] = useState(DEFAULT_CITY)
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const searchRef = useRef(null)

  const { weather, loading, error, updatedAt, refresh, refreshMs } =
    useWeather(city)

  // Recherche de villes (debounce)
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([])
      return
    }
    const t = setTimeout(async () => {
      try {
        const results = await searchCities(query)
        setSuggestions(results)
        setShowSuggestions(true)
      } catch {
        setSuggestions([])
      }
    }, 300)
    return () => clearTimeout(t)
  }, [query])

  // Fermer la liste au clic à l'extérieur
  useEffect(() => {
    function onClick(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  function selectCity(c) {
    setCity({
      name: c.name,
      country: c.country,
      admin1: c.admin1,
      latitude: c.latitude,
      longitude: c.longitude,
    })
    setQuery('')
    setSuggestions([])
    setShowSuggestions(false)
  }

  const current = weather?.current
  const hourly = weather?.hourly
  const info = current ? weatherInfo(current.weather_code, current.is_day) : null

  // Heures à venir (à partir de l'heure actuelle)
  const upcoming = hourly
    ? hourly.time
        .map((time, i) => ({
          time,
          temp: hourly.temperature_2m[i],
          code: hourly.weather_code[i],
          rain: hourly.precipitation_probability?.[i],
        }))
        .filter((h) => new Date(h.time) >= new Date(weather.current.time))
        .slice(0, 12)
    : []

  const windDirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO']
  const windDir = windDirs[Math.round((current?.wind_direction_10m ?? 0) / 45) % 8]

  return (
    <div className="app">
      <header className="app-header">
        <h1>Météo</h1>
        <form
          className="search"
          ref={searchRef}
          onSubmit={(e) => {
            e.preventDefault()
            if (suggestions.length > 0) selectCity(suggestions[0])
          }}
        >
          <input
            type="text"
            placeholder="Rechercher une ville…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => suggestions.length && setShowSuggestions(true)}
          />
          <button type="submit" aria-label="Rechercher">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.5" y2="16.5" />
            </svg>
          </button>
          {showSuggestions && suggestions.length > 0 && (
            <ul className="suggestions">
              {suggestions.map((s, i) => (
                <li key={i} onClick={() => selectCity(s)}>
                  <strong>{s.name}</strong>
                  <span>
                    {s.admin1 ? `${s.admin1}, ` : ''}
                    {s.country}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </form>
      </header>

      <main className="card">
        {!current && loading && <p className="status">Chargement…</p>}
        {error && <p className="status error">{error}</p>}

        {current && info && (
          <>
            <div className="current">
              <div className="current-main">
                <WeatherIcon name={info.icon} size={84} />
                <div>
                  <div className="temp">{Math.round(current.temperature_2m)}°</div>
                  <div className="label">{info.label}</div>
                </div>
              </div>
              <div className="place">
                <h2>{city.name}</h2>
                <p>
                  {city.admin1 ? `${city.admin1}, ` : ''}
                  {city.country}
                </p>
                <p className="local-time">
                  {new Intl.DateTimeFormat('fr-FR', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    hour: '2-digit',
                    minute: '2-digit',
                  }).format(new Date(current.time))}
                </p>
              </div>
            </div>

            <div className="details">
              <div className="detail">
                <span className="detail-label">Ressenti</span>
                <span className="detail-value">
                  {Math.round(current.apparent_temperature)}°
                </span>
              </div>
              <div className="detail">
                <span className="detail-label">Humidité</span>
                <span className="detail-value">{current.relative_humidity_2m}%</span>
              </div>
              <div className="detail">
                <span className="detail-label">Vent</span>
                <span className="detail-value">
                  {Math.round(current.wind_speed_10m)} km/h {windDir}
                </span>
              </div>
              <div className="detail">
                <span className="detail-label">Rafales</span>
                <span className="detail-value">
                  {Math.round(current.wind_gusts_10m)} km/h
                </span>
              </div>
              <div className="detail">
                <span className="detail-label">Pression</span>
                <span className="detail-value">
                  {Math.round(current.pressure_msl)} hPa
                </span>
              </div>
              <div className="detail">
                <span className="detail-label">Précipitations</span>
                <span className="detail-value">
                  {current.precipitation.toFixed(1)} mm
                </span>
              </div>
              <div className="detail">
                <span className="detail-label">Nébulosité</span>
                <span className="detail-value">{current.cloud_cover}%</span>
              </div>
              <div className="detail">
                <span className="detail-label">Lever/Coucher</span>
                <span className="detail-value">
                  {weather.daily
                    ? `${formatTime(weather.daily.sunrise[0], weather.timezone)} / ${formatTime(weather.daily.sunset[0], weather.timezone)}`
                    : '—'}
                </span>
              </div>
            </div>

            {upcoming.length > 0 && (
              <section className="hourly">
                <h3>Heures à venir</h3>
                <div className="hourly-scroll">
                  {upcoming.map((h, i) => {
                    const hi = weatherInfo(h.code)
                    return (
                      <div className="hour" key={i}>
                        <span className="hour-time">
                          {formatTime(h.time, weather.timezone)}
                        </span>
                        <WeatherIcon name={hi.icon} size={30} />
                        <span className="hour-temp">
                          {Math.round(h.temp)}°
                        </span>
                        {h.rain != null && (
                          <span className="hour-rain">{h.rain}%</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <footer className="app-footer">
        {updatedAt && (
          <span>
            Dernière mise à jour :{' '}
            {updatedAt.toLocaleTimeString('fr-FR')}
            {' — '}actualisation auto toutes les {refreshMs / 1000} s
          </span>
        )}
        <button onClick={refresh} disabled={loading}>
          {loading ? '…' : 'Actualiser'}
        </button>
      </footer>
    </div>
  )
}
