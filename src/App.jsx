import { useState } from 'react'
import backgroundImg from './assets/background.svg'
import './App.css'

// Data
const STORY_NODES = {
  0: {
    id: 0,
    title:
      'Your car has blown a tire on a winding mountain road in the middle of nowhere with no cell phone reception. You decide to hitchhike. A rusty pickup truck rumbles to a stop next to you. A man with a wide-brimmed hat opens the passenger door and asks: "Need a ride, traveler?"',
    choice1: 'I’ll hop in. Thanks for the help!',
    choice1Next: 2,
    choice2: 'Better ask him if he’s trustworthy first.',
    choice2Next: 1,
    isEnding: false,
  },
  1: {
    id: 1,
    title: 'He nods slowly, unfazed by the question, and smiles calmly.',
    choice1: 'At least he’s honest. I’ll climb in.',
    choice1Next: 2,
    choice2: 'Wait, I know how to change a tire myself.',
    choice2Next: 3,
    isEnding: false,
  },
  2: {
    id: 2,
    title:
      'As you begin to drive down the misty pass, the driver starts talking about an old map locked inside the glovebox. He asks you to reach over and open it.',
    choice1: 'Open the glovebox and inspect the map.',
    choice1Next: 5,
    choice2: 'Politely decline and ask to be dropped off at the next town.',
    choice2Next: 4,
    isEnding: false,
  },
  3: {
    id: 3,
    title:
      'You wave him off and swap the spare tire in record time under the moonlight. Twenty minutes later, you cruise safely into town with a great story to tell. (Ending 1 of 3)',
    choice1: 'Restart',
    choice1Next: 0,
    choice2: '',
    choice2Next: null,
    isEnding: true,
  },
  4: {
    id: 4,
    title:
      'He respects your caution and pulls up beside a warm roadside diner just past the ridge. You grab a hot coffee and call a tow truck from the landline. (Ending 2 of 3)',
    choice1: 'Restart',
    choice1Next: 0,
    choice2: '',
    choice2Next: null,
    isEnding: true,
  },
  5: {
    id: 5,
    title:
      'Inside the glovebox is a hand-drawn trail map to a hidden observatory overlooking the valley. Together you watch the meteor shower peak at midnight before he drops you off at the village square. (Ending 3 of 3)',
    choice1: 'Restart',
    choice1Next: 0,
    choice2: '',
    choice2Next: null,
    isEnding: true,
  },
}

// Story Logic Hook
function useStory(nodes) {
  const [nodeId, setNodeId] = useState(0)
  const [stepCount, setStepCount] = useState(1)

  const currentNode = nodes[nodeId]

  const restartStory = () => {
    setNodeId(0)
    setStepCount(1)
  }

  const chooseOption = (choiceNumber) => {
    const nextId =
      choiceNumber === 1 ? currentNode.choice1Next : currentNode.choice2Next

    if (nextId === null || nextId === undefined) return

    if (currentNode.isEnding) {
      restartStory()
      return
    }

    setNodeId(nextId)
    setStepCount((prev) => prev + 1)
  }

  return {
    currentNode,
    stepCount,
    chooseOption,
    restartStory,
  }
}

// Component
export default function App() {
  const { currentNode, stepCount, chooseOption, restartStory } = useStory(STORY_NODES)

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
