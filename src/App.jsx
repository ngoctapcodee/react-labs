import { useCallback, useEffect, useState } from 'react'
import { XYLOPHONE_KEYS } from './data/keys'
import './App.css'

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
