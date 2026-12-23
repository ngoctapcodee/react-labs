export default function ReusableCard({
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
