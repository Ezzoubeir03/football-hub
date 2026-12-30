import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  Bell,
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
  const close = () => setOpen(false)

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
          <label className="header-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search teams, players or competitions…"
              disabled
              title="Search is coming soon"
              aria-label="Search (coming soon)"
            />
          </label>
          <div className="header-actions">
            <button className="icon-button" disabled title="Notifications are coming soon" aria-label="Notifications (coming soon)">
              <Bell size={19} />
            </button>
            <Link className="button button-small" to="/login">
              Sign in
            </Link>
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  )
}
