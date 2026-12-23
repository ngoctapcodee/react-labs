import backgroundImg from './assets/background.svg'
import { useStory } from './logic/useStory'
import './App.css'

export default function App() {
  const { currentNode, stepCount, chooseOption, restartStory } = useStory()

  return (
    <div
      className="destini-app"
      style={{ backgroundImage: `url(${backgroundImg})` }}
    >
      <header className="destini-header">
        <h1>Destini</h1>
        <div className="header-controls">
          <span className="step-badge">Chapter {stepCount}</span>
          {stepCount > 1 && (
            <button
              type="button"
              className="mini-restart"
              onClick={restartStory}
            >
              Restart
            </button>
          )}
        </div>
      </header>

      <main className="destini-container">
        <article className="story-card" aria-live="polite">
          {currentNode.isEnding && <span className="ending-pill">Story Ending</span>}
          <p className="story-text">{currentNode.title}</p>
        </article>

        <div className="choices">
          <button
            type="button"
            className="choice-btn choice-primary"
            onClick={() => chooseOption(1)}
          >
            {currentNode.choice1}
          </button>

          {!currentNode.isEnding && currentNode.choice2 && (
            <button
              type="button"
              className="choice-btn choice-secondary"
              onClick={() => chooseOption(2)}
            >
              {currentNode.choice2}
            </button>
          )}
        </div>
      </main>
    </div>
  )
}
