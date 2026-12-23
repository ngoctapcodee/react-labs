import { useState } from 'react'
import { HashRouter, Route, Routes, useLocation, useNavigate } from 'react-router'
import './App.css'

// BMI Calculation Logic
function calculateBmi(heightCm, weightKg) {
  const heightM = heightCm / 100
  const raw = weightKg / (heightM * heightM)
  const bmi = Number(raw.toFixed(1))

  if (bmi < 18.5) {
    return {
      bmi: bmi.toFixed(1),
      category: 'UNDERWEIGHT',
      accent: '#38bdf8',
      interpretation:
        'Your body weight is lower than the normal range. Consider a balanced, nutrient-rich diet.',
    }
  }

  if (bmi < 25) {
    return {
      bmi: bmi.toFixed(1),
      category: 'NORMAL',
      accent: '#24d876',
      interpretation:
        'You have a normal body weight. Keep up your healthy lifestyle!',
    }
  }

  if (bmi < 30) {
    return {
      bmi: bmi.toFixed(1),
      category: 'OVERWEIGHT',
      accent: '#fbbf24',
      interpretation:
        'Your body weight is slightly above the normal range. Regular exercise can help.',
    }
  }

  return {
    bmi: bmi.toFixed(1),
    category: 'OBESE',
    accent: '#f87171',
    interpretation:
      'Your BMI is in the obese range. Consider consulting a healthcare professional for personalized guidance.',
  }
}

// Reusable Components
function ReusableCard({
  children,
  active = false,
  className = '',
  onClick,
  asButton = false,
  ariaPressed,
}) {
  const classes = `reusable-card ${active ? 'card-active' : ''} ${className}`.trim()

  if (asButton) {
    return (
      <button
        type="button"
        className={`${classes} card-clickable`}
        onClick={onClick}
        aria-pressed={ariaPressed}
      >
        {children}
      </button>
    )
  }

  return <section className={classes}>{children}</section>
}

function GenderButton({ label, icon, selected, onSelect }) {
  return (
    <ReusableCard
      asButton
      active={selected}
      onClick={onSelect}
      ariaPressed={selected}
      className="gender-card"
    >
      <span className="gender-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="card-label">{label}</span>
    </ReusableCard>
  )
}

function CounterCard({
  label,
  value,
  unit = '',
  onDecrement,
  onIncrement,
  min,
  max,
}) {
  return (
    <ReusableCard className="counter-card">
      <span className="card-label">{label}</span>
      <div className="metric-value">
        {value}
        {unit && <span className="metric-unit">{unit}</span>}
      </div>
      <div className="counter-buttons">
        <button
          type="button"
          className="round-btn"
          onClick={onDecrement}
          disabled={value <= min}
          aria-label={`Decrease ${label.toLowerCase()}`}
        >
          −
        </button>
        <button
          type="button"
          className="round-btn"
          onClick={onIncrement}
          disabled={value >= max}
          aria-label={`Increase ${label.toLowerCase()}`}
        >
          +
        </button>
      </div>
    </ReusableCard>
  )
}

function BottomActionButton({ label, onClick }) {
  return (
    <button type="button" className="bottom-action-btn" onClick={onClick}>
      {label}
    </button>
  )
}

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

// Pages
function InputPage() {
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

function ResultPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const data = location.state ?? {
    ...calculateBmi(172, 65),
    gender: 'male',
    height: 172,
    weight: 65,
    age: 24,
  }

  return (
    <div className="bmi-page">
      <header className="bmi-header">
        <h1>BMI CALCULATOR</h1>
      </header>

      <main className="result-main">
        <h2 className="result-heading">Your Result</h2>

        <ReusableCard className="result-card">
          <span className="result-category" style={{ color: data.accent }}>
            {data.category}
          </span>
          <div className="result-number">{data.bmi}</div>

          <div className="result-meta">
            <span>Normal BMI range: 18.5 – 24.9 kg/m²</span>
            <span>
              {data.gender.toUpperCase()} • {data.height} cm • {data.weight} kg • Age{' '}
              {data.age}
            </span>
          </div>

          <p className="result-interpretation">{data.interpretation}</p>
        </ReusableCard>
      </main>

      <BottomActionButton label="RE-CALCULATE" onClick={() => navigate('/')} />
    </div>
  )
}

// Root App
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<InputPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </HashRouter>
  )
}
