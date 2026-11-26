const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

export async function searchCities(query) {
  const res = await fetch(
    `${GEO_URL}?name=${encodeURIComponent(query)}&count=6&language=fr&format=json`
  )
  if (!res.ok) throw new Error('Erreur lors de la recherche')
  const data = await res.json()
  return data.results || []
}

export async function fetchWeather(city) {
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
    hourly: 'temperature_2m,weather_code,precipitation_probability',
    daily: 'sunrise,sunset',
    forecast_days: '1',
    timezone: 'auto',
  })
  const res = await fetch(`${FORECAST_URL}?${params}`)
  if (!res.ok) throw new Error('Erreur lors de la récupération de la météo')
  const data = await res.json()
  return data
}

// https://open-meteo.com/en/docs - WMO Weather interpretation codes
export function weatherInfo(code, isDay = 1) {
  const table = {
    0: { label: isDay ? 'Ciel dégagé' : 'Ciel dégagé (nuit)', icon: 'sun' },
    1: { label: 'Plutôt dégagé', icon: 'sun-cloud' },
    2: { label: 'Partiellement nuageux', icon: 'cloud-sun' },
    3: { label: 'Couvert', icon: 'cloud' },
    45: { label: 'Brouillard', icon: 'fog' },
    48: { label: 'Brouillard givrant', icon: 'fog' },
    51: { label: 'Bruine légère', icon: 'drizzle' },
    53: { label: 'Bruine modérée', icon: 'drizzle' },
    55: { label: 'Bruine forte', icon: 'drizzle' },
    56: { label: 'Bruine verglaçante', icon: 'sleet' },
    57: { label: 'Bruine verglaçante forte', icon: 'sleet' },
    61: { label: 'Pluie légère', icon: 'rain' },
    63: { label: 'Pluie modérée', icon: 'rain' },
    65: { label: 'Pluie forte', icon: 'rain' },
    66: { label: 'Pluie verglaçante', icon: 'sleet' },
    67: { label: 'Pluie verglaçante forte', icon: 'sleet' },
    71: { label: 'Neige légère', icon: 'snow' },
    73: { label: 'Neige modérée', icon: 'snow' },
    75: { label: 'Neige forte', icon: 'snow' },
    77: { label: 'Grains de neige', icon: 'snow' },
    80: { label: 'Averses légères', icon: 'rain' },
    81: { label: 'Averses modérées', icon: 'rain' },
    82: { label: 'Averses fortes', icon: 'rain' },
    85: { label: 'Averses de neige', icon: 'snow' },
    86: { label: 'Averses de neige fortes', icon: 'snow' },
    95: { label: 'Orage', icon: 'storm' },
    96: { label: 'Orage avec grêle', icon: 'storm' },
    99: { label: 'Orage violent avec grêle', icon: 'storm' },
  }
  return table[code] || { label: 'Inconnu', icon: 'cloud' }
}
