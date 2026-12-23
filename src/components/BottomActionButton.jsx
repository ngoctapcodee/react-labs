export default function BottomActionButton({ label, onClick }) {
  return (
    <button type="button" className="bottom-action-btn" onClick={onClick}>
      {label}
    </button>
  )
}
