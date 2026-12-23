import ReusableCard from './ReusableCard'

export default function GenderButton({ label, icon, selected, onSelect }) {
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
