import { useQuiz } from './logic/useQuiz'
import './App.css'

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
  } = useQuiz()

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
