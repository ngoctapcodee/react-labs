import { useCallback, useEffect, useState } from 'react'
import weatherBg from './assets/weather-bg.svg'
import './App.css'

// Weather API Logic
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

function getApiKey() {
  const key = import.meta.env.VITE_OWM_API_KEY?.trim()
  if (!key || key === 'your_openweathermap_api_key_here') {
    throw new Error(
      'Missing OpenWeatherMap API key. Copy .env.example to .env and set VITE_OWM_API_KEY.'
    )
  }
  return key
}

async function requestWeather(params) {
  const apiKey = getApiKey()
  const searchParams = new URLSearchParams({
    ...params,
    appid: apiKey,
    units: 'metric',
  })

  const response = await fetch(`${BASE_URL}?${searchParams.toString()}`)

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid OpenWeatherMap API key. Check VITE_OWM_API_KEY in .env.')
    }
    if (response.status === 404) {
      throw new Error('City not found. Please check the spelling and try again.')
    }
    throw new Error(`Weather request failed (${response.status}). Please try again.`)
  }

  return response.json()
}

function fetchWeatherByCity(city) {
  const trimmed = city.trim()
  if (!trimmed) {
    return Promise.reject(new Error('Please enter a city name.'))
  }
  return requestWeather({ q: trimmed })
}

function fetchWeatherByCoords(lat, lon) {
  return requestWeather({ lat: String(lat), lon: String(lon) })
}

// Display Helpers
function getWeatherIcon(conditionId) {
  if (conditionId < 300) return '⛈️'
  if (conditionId < 400) return '🌦️'
  if (conditionId < 600) return '🌧️'
  if (conditionId < 700) return '❄️'
  if (conditionId < 800) return '🌫️'
  if (conditionId === 800) return '☀️'
  if (conditionId <= 804) return '☁️'
  return '🌤️'
}

function getWeatherAdvice(tempCelsius) {
  if (tempCelsius >= 28) return 'Stay hydrated and wear light, breathable clothes.'
  if (tempCelsius >= 20) return 'Pleasant weather — great time for a walk outside.'
  if (tempCelsius >= 12) return 'A light jacket or sweater will keep you comfortable.'
  return 'Bundle up warm with a coat, scarf, and gloves.'
}

// Component
export default function App() {
  const [cityInput, setCityInput] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const loadByCoords = useCallback(async (lat, lon) => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchWeatherByCoords(lat, lon)
      setWeather(data)
    } catch (err) {
      setError(err.message || 'Unable to fetch weather for your location.')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleUseLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }
    setLoading(true)
    setError('')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        loadByCoords(position.coords.latitude, position.coords.longitude)
      },
      (geoErr) => {
        setLoading(false)
        setError(
          geoErr.message ||
            'Location permission denied. You can still search by city name.'
        )
      },
      { timeout: 10000 }
    )
  }, [loadByCoords])

  useEffect(() => {
    if (!import.meta.env.VITE_OWM_API_KEY || !navigator.geolocation) return
    let cancelled = false

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        if (cancelled) return
        setLoading(true)
        setError('')
        try {
          const data = await fetchWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          )
          if (!cancelled) setWeather(data)
        } catch (err) {
          if (!cancelled) {
            setError(err.message || 'Unable to fetch weather for your location.')
          }
        } finally {
          if (!cancelled) setLoading(false)
        }
      },
      () => {},
      { timeout: 10000 }
    )

    return () => {
      cancelled = true
    }
  }, [])

  const handleCitySearch = async (event) => {
    event.preventDefault()
    if (!cityInput.trim()) {
      setError('Please enter a city name.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const data = await fetchWeatherByCity(cityInput)
      setWeather(data)
    } catch (err) {
      setError(err.message || 'Could not load weather data.')
    } finally {
      setLoading(false)
    }
  }

  const condition = weather?.weather?.[0]
  const temp = weather ? Math.round(weather.main.temp) : null

  return (
    <div
      className="clima-app"
      style={{ backgroundImage: `url(${weatherBg})` }}
    >
      <header className="clima-header">
        <h1>Clima</h1>
        <button
          type="button"
          className="location-btn"
          onClick={handleUseLocation}
          disabled={loading}
          title="Get weather for current location"
        >
          📍 My Location
        </button>
      </header>

      <main className="clima-container">
        <form className="search-form" onSubmit={handleCitySearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Search city (e.g., Hanoi, Tokyo, London)..."
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            aria-label="City name"
          />
          <button type="submit" className="search-btn" disabled={loading}>
            Search
          </button>
        </form>

        {loading && (
          <div className="status-card" role="status" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <p>Fetching live weather...</p>
          </div>
        )}

        {!loading && error && (
          <div className="error-card" role="alert">
            <strong>Unable to load weather</strong>
            <p>{error}</p>
          </div>
        )}

        {!loading && weather && (
          <section className="weather-card" aria-live="polite">
            <div className="weather-location">
              <h2>
                {weather.name}
                {weather.sys?.country ? `, ${weather.sys.country}` : ''}
              </h2>
              <p className="weather-desc">{condition?.description}</p>
            </div>

            <div className="weather-hero">
              <span className="weather-emoji" aria-hidden="true">
                {getWeatherIcon(condition?.id ?? 800)}
              </span>
              <span className="weather-temp">{temp}°C</span>
            </div>

            <div className="weather-metrics">
              <div className="metric-box">
                <span className="metric-label">Feels Like</span>
                <strong>{Math.round(weather.main.feels_like)}°C</strong>
              </div>
              <div className="metric-box">
                <span className="metric-label">Humidity</span>
                <strong>{weather.main.humidity}%</strong>
              </div>
              <div className="metric-box">
                <span className="metric-label">Wind</span>
                <strong>{weather.wind?.speed ?? 0} m/s</strong>
              </div>
            </div>

            <p className="weather-advice">{getWeatherAdvice(temp)}</p>
          </section>
        )}

        {!loading && !weather && !error && (
          <section className="status-card">
            <p>
              Search for any city above or tap <strong>My Location</strong> to
              view live weather conditions.
            </p>
          </section>
        )}
      </main>
    </div>
  )
}
