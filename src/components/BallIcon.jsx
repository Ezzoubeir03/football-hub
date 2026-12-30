// Original football icon drawn as SVG (no third-party artwork).
export default function BallIcon({ size = 32, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="14.5" fill="#f1f5fb" stroke="#22c55e" strokeWidth="1.5" />
      <polygon points="16,10 21.7,14.1 19.5,20.8 12.5,20.8 10.3,14.1" fill="#0b1220" />
      <path
        d="M16 10V4.5M21.7 14.1l5.3-1.7M19.5 20.8l3.3 4.5M12.5 20.8l-3.3 4.5M10.3 14.1L5 12.4"
        stroke="#0b1220"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
