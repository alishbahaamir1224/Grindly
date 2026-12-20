// Grindly logo: a checklist (two ticked items, one still to do in orange)
function Logo({ className = '' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="7" y="7" width="55" height="55" rx="15" fill="#8b5cf6" />
      <rect x="2" y="2" width="55" height="55" rx="15" fill="#c6ff3d" />
      <g
        fill="none"
        stroke="#0c0c14"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 17l4 4 7-8" />
        <path d="M30 17h17" />
        <path d="M12 30l4 4 7-8" />
        <path d="M30 30h17" />
        <path d="M30 43h17" />
      </g>
      <rect
        x="12"
        y="38"
        width="11"
        height="11"
        rx="3"
        fill="none"
        stroke="#ff9f1c"
        strokeWidth="4"
      />
    </svg>
  )
}

export default Logo
