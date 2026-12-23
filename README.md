# Lab 07 — Destini

A branching choose-your-own-adventure story app built with React and Vite, separating story graph data from traversal logic.

## Features
- Branching story graph with 2 choices per step and 3 distinct endings
- Story data (`STORY_NODES`) and traversal logic (`useStory`) cleanly separated inside `src/App.jsx`
- Custom bundled SVG night-sky backdrop
- Restart option available at endings and in the header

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
