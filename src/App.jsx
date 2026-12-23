import { useState } from 'react'
import './App.css'

// Data
const MAGIC_ANSWERS = [
  { text: 'YES', tone: 'positive' },
  { text: 'NO', tone: 'negative' },
  { text: 'ASK AGAIN LATER', tone: 'neutral' },
  { text: 'THE ANSWER IS YES', tone: 'positive' },
  { text: 'I HAVE NO IDEA', tone: 'neutral' },
  { text: 'DEFINITELY YES', tone: 'positive' },
  { text: 'OUTLOOK GOOD', tone: 'positive' },
  { text: 'DOUBTFUL', tone: 'negative' },
]

// Component
export default function App() {
  const [answerIndex, setAnswerIndex] = useState(null)
  const [isShaking, setIsShaking] = useState(false)

  const askBall = () => {
    if (isShaking) return
    setIsShaking(true)

    setTimeout(() => {
      let next = Math.floor(Math.random() * MAGIC_ANSWERS.length)
      if (MAGIC_ANSWERS.length > 1 && next === answerIndex) {
        next = (next + 1) % MAGIC_ANSWERS.length
      }
      setAnswerIndex(next)
      setIsShaking(false)
    }, 420)
  }

  const currentAnswer = answerIndex === null ? null : MAGIC_ANSWERS[answerIndex]

  return (
    <div className="magic-app">
      <header className="magic-header">
        <h1>Ask Me Anything</h1>
      </header>

      <main className="magic-stage">
        <p className="magic-subtitle">
          Think of a yes-or-no question, then click the Magic 8 Ball.
        </p>

        <button
          type="button"
          className={`ball-button ${isShaking ? 'shaking' : ''}`}
          onClick={askBall}
          aria-label="Click the Magic 8 Ball for a random answer"
        >
          <div className="eight-ball">
            <div className="ball-gloss" aria-hidden="true" />
            <div className="ball-window">
              {currentAnswer ? (
                <div className={`answer-triangle ${isShaking ? 'fade' : ''}`}>
                  <span className="answer-text">{currentAnswer.text}</span>
                </div>
              ) : (
                <div className="eight-badge">8</div>
              )}
            </div>
          </div>
        </button>

        <p className="status-caption" aria-live="polite">
          {isShaking
            ? 'Consulting the oracle...'
            : currentAnswer
              ? `Answer: ${currentAnswer.text}`
              : 'Tap the ball to reveal your answer'}
        </p>
      </main>
    </div>
  )
}
