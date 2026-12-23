# Lab 05 — Xylophone

A 7-key musical xylophone built with React and Vite. Each colored bar is rendered from a data array and plays a bundled `.wav` note (C4–B4) using the browser's `Audio` API.

## Features
- 7 colored xylophone bars rendered dynamically from a data array in `src/App.jsx`
- Bundled harmonic `.wav` sound files (`note1.wav`–`note7.wav`) played via `new Audio(...)`
- Click/tap support plus keyboard shortcuts (`1` through `7`)
- Responsive full-height layout

## How to Run
```bash
npm install
npm run dev
```

To build for production:
```bash
npm run build
npm run preview
```
