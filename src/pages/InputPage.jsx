import { useState } from 'react'
import { useNavigate } from 'react-router'
import BottomActionButton from '../components/BottomActionButton'
import CounterCard from '../components/CounterCard'
import GenderButton from '../components/GenderButton'
import ReusableCard from '../components/ReusableCard'
import { calculateBmi } from '../utils/bmi'

const MaleIcon = (
  <svg viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="10" cy="14" r="5.5" />
    <path d="M14 10l6-6" />
    <path d="M15 4h5v5" />
  </svg>
)

const FemaleIcon = (
  <svg viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="9" r="5.5" />
    <path d="M12 14.5V21" />
    <path d="M9 18h6" />
  </svg>
)

export default function InputPage() {
  const navigate = useNavigate()
  const [gender, setGender] = useState('male')
  const [height, setHeight] = useState(172)
  const [weight, setWeight] = useState(65)
  const [age, setAge] = useState(24)

  const handleCalculate = () => {
    const result = calculateBmi(height, weight)
    navigate('/result', {
      state: {
        ...result,
        gender,
        height,
        weight,
        age,
      },
    })
  }

  return (
    <div className="bmi-page">
      <header className="bmi-header">
        <h1>BMI CALCULATOR</h1>
      </header>

      <main className="bmi-grid">
        <div className="two-col">
          <GenderButton
            label="MALE"
            icon={MaleIcon}
            selected={gender === 'male'}
            onSelect={() => setGender('male')}
          />
          <GenderButton
            label="FEMALE"
            icon={FemaleIcon}
            selected={gender === 'female'}
            onSelect={() => setGender('female')}
          />
        </div>

        <ReusableCard className="height-card">
          <span className="card-label">HEIGHT</span>
          <div className="metric-value">
            {height}
            <span className="metric-unit">cm</span>
          </div>
          <input
            type="range"
            min="120"
            max="220"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="height-slider"
            aria-label="Height in centimeters"
          />
          <div className="slider-ticks">
            <span>120 cm</span>
            <span>220 cm</span>
          </div>
        </ReusableCard>

        <div className="two-col">
          <CounterCard
            label="WEIGHT"
            value={weight}
            unit="kg"
            min={25}
            max={250}
            onDecrement={() => setWeight((w) => Math.max(25, w - 1))}
            onIncrement={() => setWeight((w) => Math.min(250, w + 1))}
          />
          <CounterCard
            label="AGE"
            value={age}
            min={5}
            max={120}
            onDecrement={() => setAge((a) => Math.max(5, a - 1))}
            onIncrement={() => setAge((a) => Math.min(120, a + 1))}
          />
        </div>
      </main>

      <BottomActionButton label="CALCULATE" onClick={handleCalculate} />
    </div>
  )
}
