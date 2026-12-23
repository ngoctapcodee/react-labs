import { useCallback, useEffect, useState } from 'react'
import note1 from './assets/sounds/note1.wav'
import note2 from './assets/sounds/note2.wav'
import note3 from './assets/sounds/note3.wav'
import note4 from './assets/sounds/note4.wav'
import note5 from './assets/sounds/note5.wav'
import note6 from './assets/sounds/note6.wav'
import note7 from './assets/sounds/note7.wav'
import './App.css'

// Data
const XYLOPHONE_KEYS = [
  { id: 1, note: 'C', label: 'Do', keyHint: '1', color: '#E53935', sound: note1 },
  { id: 2, note: 'D', label: 'Re', keyHint: '2', color: '#FB8C00', sound: note2 },
  { id: 3, note: 'E', label: 'Mi', keyHint: '3', color: '#FDD835', sound: note3 },
  { id: 4, note: 'F', label: 'Fa', keyHint: '4', color: '#43A047', sound: note4 },
  { id: 5, note: 'G', label: 'Sol', keyHint: '5', color: '#00897B', sound: note5 },
  { id: 6, note: 'A', label: 'La', keyHint: '6', color: '#1E88E5', sound: note6 },
  { id: 7, note: 'B', label: 'Si', keyHint: '7', color: '#8E24AA', sound: note7 },
]

// Component
export default function App() {
  const [activeKeyId, setActiveKeyId] = useState(null)

  const playKey = useCallback((keyItem) => {
    const audio = new Audio(keyItem.sound)
    audio.currentTime = 0
    audio.play().catch(() => {})

    setActiveKeyId(keyItem.id)
    setTimeout(() => {
      setActiveKeyId((current) => (current === keyItem.id ? null : current))
    }, 180)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      const matched = XYLOPHONE_KEYS.find((k) => k.keyHint === event.key)
      if (matched) {
        playKey(matched)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [playKey])

  return (
    <div className="xylo-app">
      <header className="xylo-header">
        <h1>Xylophone</h1>
        <p>Click a bar or press keys 1–7 to play</p>
      </header>

      <main className="xylo-board" role="group" aria-label="Xylophone keys">
        {XYLOPHONE_KEYS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`xylo-key ${activeKeyId === item.id ? 'active' : ''}`}
            style={{ '--key-color': item.color }}
            onClick={() => playKey(item)}
            aria-label={`Play note ${item.note} (${item.label})`}
          >
            <span className="pin" aria-hidden="true" />
            <span className="key-info">
              <strong className="note-letter">{item.note}</strong>
              <span className="note-solfege">{item.label}</span>
            </span>
            <span className="key-hint">Key {item.keyHint}</span>
            <span className="pin" aria-hidden="true" />
          </button>
        ))}
      </main>
    </div>
  )
}
