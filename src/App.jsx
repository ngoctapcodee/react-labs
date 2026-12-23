import { useState } from 'react'
import './App.css'

// Data
const QUESTIONS = [
  { id: 1, text: 'Some cats are actually allergic to humans.', answer: true },
  { id: 2, text: 'You can lead a cow down stairs but not up stairs.', answer: false },
  { id: 3, text: 'Approximately one quarter of human bones are in the feet.', answer: true },
  { id: 4, text: 'A slug’s blood is green.', answer: true },
  { id: 5, text: 'Buzz Aldrin’s mother’s maiden name was "Moon".', answer: true },
  { id: 6, text: 'It is illegal to pee in the Ocean in Portugal.', answer: true },
  {
    id: 7,
    text: 'No piece of square dry paper can be folded in half more than 7 times.',
    answer: false,
  },
  {
    id: 8,
    text: 'In London, UK, if you happen to die in the House of Parliament, you are technically entitled to a state funeral.',
    answer: true,
  },
  {
    id: 9,
    text: 'The loudest sound produced by any animal is 188 decibels. That animal is the African Elephant.',
    answer: false,
  },
  { id: 10, text: 'Google was originally called "Backrub".', answer: true },
]

// Quiz Logic Hook
function useQuiz(questions) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [results, setResults] = useState([])

  const totalQuestions = questions.length
  const isFinished = currentIndex >= totalQuestions
  const currentQuestion = isFinished ? null : questions[currentIndex]
  const score = results.filter(Boolean).length

  const answerQuestion = (userChoice) => {
    if (isFinished) return
    const isCorrect = userChoice === currentQuestion.answer
    setResults((prev) => [...prev, isCorrect])
    setCurrentIndex((prev) => prev + 1)
  }

  const restartQuiz = () => {
    setCurrentIndex(0)
    setResults([])
  }

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    results,
    score,
    isFinished,
    answerQuestion,
    restartQuiz,
  }
}

// UI Components
function ResultIcon({ correct }) {
  if (correct) {
    return (
      <span className="score-icon correct" title="Correct" aria-label="Correct">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
    )
  }
  return (
    <span className="score-icon wrong" title="Wrong" aria-label="Wrong">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </span>
  )
}

export default function App() {
  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    results,
    score,
    isFinished,
    answerQuestion,
    restartQuiz,
  } = useQuiz(QUESTIONS)

  const percentage = Math.round((score / totalQuestions) * 100)

  return (
    <div className="quiz-app">
      <header className="quiz-header">
        <h1>Quizzler</h1>
        <span className="quiz-progress">
          {isFinished
            ? `Completed (${totalQuestions}/${totalQuestions})`
            : `Question ${currentIndex + 1} of ${totalQuestions}`}
        </span>
      </header>

      <main className="quiz-container">
        {isFinished ? (
          <section className="summary-card" aria-live="polite">
            <p className="summary-eyebrow">Quiz Complete!</p>
            <h2 className="summary-score">
              You scored {score} / {totalQuestions}
            </h2>
            <p className="summary-message">
              {percentage >= 80
                ? 'Outstanding work! You really know your trivia.'
                : percentage >= 50
                  ? 'Nice job! Want to try for a perfect score?'
                  : 'Good effort! Give it another try to beat your score.'}
            </p>
            <button type="button" className="btn btn-restart" onClick={restartQuiz}>
              Restart Quiz
            </button>
          </section>
        ) : (
          <>
            <section className="question-card">
              <p className="question-text">{currentQuestion.text}</p>
            </section>

            <div className="actions">
              <button
                type="button"
                className="btn btn-true"
                onClick={() => answerQuestion(true)}
              >
                True
              </button>
              <button
                type="button"
                className="btn btn-false"
                onClick={() => answerQuestion(false)}
              >
                False
              </button>
            </div>
          </>
        )}

        <footer className="scorekeeper" aria-label="Answer history">
          {results.length === 0 ? (
            <span className="scorekeeper-placeholder">
              Your answer icons will appear here
            </span>
          ) : (
            results.map((isCorrect, idx) => (
              <ResultIcon key={idx} correct={isCorrect} />
            ))
          )}
        </footer>
      </main>
    </div>
  )
}
