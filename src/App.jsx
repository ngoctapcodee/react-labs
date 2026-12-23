import { useState } from 'react'
import dice1 from './assets/dice-1.svg'
import dice2 from './assets/dice-2.svg'
import dice3 from './assets/dice-3.svg'
import dice4 from './assets/dice-4.svg'
import dice5 from './assets/dice-5.svg'
import dice6 from './assets/dice-6.svg'
import './App.css'

const DICE_FACES = [dice1, dice2, dice3, dice4, dice5, dice6]

function randomDie() {
  return Math.floor(Math.random() * 6) + 1
}

export default function App() {
  const [leftDice, setLeftDice] = useState(1)
  const [rightDice, setRightDice] = useState(4)
  const [rollCount, setRollCount] = useState(0)
  const [isRolling, setIsRolling] = useState(false)

  const rollDice = () => {
    setIsRolling(true)
    setLeftDice(randomDie())
    setRightDice(randomDie())
    setRollCount((prev) => prev + 1)
    setTimeout(() => setIsRolling(false), 220)
  }

  return (
    <div className="dicee-app">
      <header className="dicee-header">
        <h1>Dicee</h1>
      </header>

      <main className="dicee-stage">
        <p className="dicee-hint">Click either die or press Roll Dice</p>

        <div className="dice-row">
          <button
            type="button"
            className={`dice-button ${isRolling ? 'rolling' : ''}`}
            onClick={rollDice}
            aria-label={`Left die showing ${leftDice}. Click to roll both dice.`}
          >
            <img src={DICE_FACES[leftDice - 1]} alt={`Die ${leftDice}`} />
          </button>

          <button
            type="button"
            className={`dice-button ${isRolling ? 'rolling' : ''}`}
            onClick={rollDice}
            aria-label={`Right die showing ${rightDice}. Click to roll both dice.`}
          >
            <img src={DICE_FACES[rightDice - 1]} alt={`Die ${rightDice}`} />
          </button>
        </div>

        <div className="dicee-stats">
          <span>
            Total: <strong>{leftDice + rightDice}</strong>
          </span>
          <span className="dot">•</span>
          <span>
            Rolls: <strong>{rollCount}</strong>
          </span>
        </div>

        <button type="button" className="roll-cta" onClick={rollDice}>
          Roll Dice
        </button>
      </main>
    </div>
  )
}
