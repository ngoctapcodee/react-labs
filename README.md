# Lab 09 — Clima

A live weather app built with React and Vite using `fetch`, `navigator.geolocation`, and the OpenWeatherMap Current Weather API.

## Features
- Current location weather via `navigator.geolocation`
- Search weather by city name
- Loading spinner and clear error states
- Environment-based API key configuration (`VITE_OWM_API_KEY`) with `.env.example`

## Setup & How to Run
1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Copy `.env.example` to `.env` and set your API key:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_OWM_API_KEY=your_actual_api_key
   ```
3. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```

To build for production:
```bash
npm run build
npm run preview
```
