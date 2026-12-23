import { useLocation, useNavigate } from 'react-router'
import BottomActionButton from '../components/BottomActionButton'
import ReusableCard from '../components/ReusableCard'
import { calculateBmi } from '../utils/bmi'

export default function ResultPage() {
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
