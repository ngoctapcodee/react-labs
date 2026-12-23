import ReusableCard from './ReusableCard'

export default function CounterCard({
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
