import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  CalendarDays,
  LayoutDashboard,
  ListOrdered,
  Newspaper,
  Search,
  Shield,
  Trophy,
  User,
} from 'lucide-react'
import BallIcon from './BallIcon'

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/leagues', label: 'Leagues', icon: Trophy },
  { to: '/matches', label: 'Match Center', icon: CalendarDays },
  { to: '/standings', label: 'Standings', icon: ListOrdered },
  { to: '/teams', label: 'Teams', icon: Shield },
  { to: '/players', label: 'Players', icon: User },
  { to: '/news', label: 'News', icon: Newspaper },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const close = () => setOpen(false)

  const submitSearch = (event) => {
    event.preventDefault()
    const q = text.trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu">
          ☰
        </button>
        <span>Football Hub</span>
      </header>

      {open && <div className="scrim" onClick={close} />}

      <aside className={`sidebar${open ? ' open' : ''}`}>
        <Link className="brand" to="/" onClick={close}>
          <BallIcon size={40} />
          <span className="brand-text">
            Football
            <strong>Hub</strong>
          </span>
        </Link>

        <nav className="nav" aria-label="Main">
          {NAV.map((item) => {
            const Icon = item.icon
            return (
              <NavLink key={item.to} to={item.to} end={item.end} className="nav-link" onClick={close}>
                <Icon size={19} />
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="sidebar-promo">
          <Trophy size={40} />
          <strong>Football unites the world</strong>
          <span>Follow. Compare. Enjoy.</span>
        </div>
        <p className="sidebar-note">Sample data is always labelled.</p>
      </aside>

      <main className="content">
        <div className="header">
          <form className="header-search" role="search" onSubmit={submitSearch}>
            <Search size={18} />
            <input
              type="search"
              placeholder="Search teams, players, competitions or news…"
              value={text}
              onChange={(event) => setText(event.target.value)}
              aria-label="Search"
            />
          </form>
        </div>
        <Outlet key={location.pathname} />
      </main>
    </div>
  )
}
