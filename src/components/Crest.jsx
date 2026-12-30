import { useState } from 'react'

// Shows a logo, or the initials of the name when there is no logo (or it fails to load).
export default function Crest({ name, logoUrl, size = 48 }) {
  const [failed, setFailed] = useState(false)
  const style = { width: size, height: size, fontSize: size * 0.36 }
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

  if (logoUrl && !failed) {
    return (
      <img
        className="crest"
        style={style}
        src={logoUrl}
        alt={`${name} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    )
  }
  return (
    <div className="crest crest-fallback" style={style} aria-hidden="true">
      {initials}
    </div>
  )
}
