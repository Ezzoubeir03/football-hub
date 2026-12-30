import { ArrowRight, CalendarDays, Shield, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'

const count = (state) => (state.data ? state.data.length : '–')

function HeroStat({ icon: Icon, label, value, caption }) {
  return (
    <div className="hero-stat">
      <Icon size={26} className="hero-stat-icon" />
      <span className="hero-stat-label">{label}</span>
      <strong>{value}</strong>
      <small>{caption}</small>
    </div>
  )
}

// Original decorative artwork: pitch markings and a soft glow.
function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 700 320" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="hero-glow" cx="62%" cy="45%" r="55%">
          <stop offset="0" stopColor="#22c55e" stopOpacity="0.32" />
          <stop offset="1" stopColor="#22c55e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="700" height="320" fill="url(#hero-glow)" />
      <g fill="none" stroke="#22c55e" strokeOpacity="0.25" strokeWidth="2">
        <circle cx="440" cy="160" r="95" />
        <line x1="440" y1="0" x2="440" y2="320" />
        <rect x="560" y="80" width="150" height="160" />
        <rect x="170" y="80" width="150" height="160" />
        <circle cx="440" cy="160" r="5" fill="#22c55e" fillOpacity="0.5" />
      </g>
    </svg>
  )
}

export default function HeroBanner({ leagues, teams, matches }) {
  return (
    <section className="hero-banner">
      <HeroArt />
      <div className="hero-copy">
        <span className="hero-eyebrow">Football Hub</span>
        <h1>
          Football.
          <br />
          <span>All in One Place.</span>
        </h1>
        <p>Results, fixtures, tables and news. Every record shows where its data comes from.</p>
        <Link className="button button-lg" to="/matches">
          Explore Matches
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className="hero-stats">
        <HeroStat icon={Trophy} label="Leagues" value={count(leagues)} caption="Competitions tracked" />
        <HeroStat icon={Shield} label="Teams" value={count(teams)} caption="Clubs in the database" />
        <HeroStat icon={CalendarDays} label="Matches" value={count(matches)} caption="Results and fixtures" />
      </div>
    </section>
  )
}
