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

export function fetchWeatherByCity(city) {
  const trimmed = city.trim()
  if (!trimmed) {
    return Promise.reject(new Error('Please enter a city name.'))
  }
  return requestWeather({ q: trimmed })
}

export function fetchWeatherByCoords(lat, lon) {
  return requestWeather({ lat: String(lat), lon: String(lon) })
}
