export function getWeatherIcon(conditionId) {
  if (conditionId < 300) return '⛈️'
  if (conditionId < 400) return '🌦️'
  if (conditionId < 600) return '🌧️'
  if (conditionId < 700) return '❄️'
  if (conditionId < 800) return '🌫️'
  if (conditionId === 800) return '☀️'
  if (conditionId <= 804) return '☁️'
  return '🌤️'
}

export function getWeatherAdvice(tempCelsius) {
  if (tempCelsius >= 28) return 'Stay hydrated and wear light, breathable clothes.'
  if (tempCelsius >= 20) return 'Pleasant weather — great time for a walk outside.'
  if (tempCelsius >= 12) return 'A light jacket or sweater will keep you comfortable.'
  return 'Bundle up warm with a coat, scarf, and gloves.'
}
