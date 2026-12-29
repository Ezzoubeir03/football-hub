import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const NAV = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/leagues', label: 'Leagues' },
  { to: '/teams', label: 'Teams' },
  { to: '/players', label: 'Players' },
  { to: '/matches', label: 'Match Center' },
  { to: '/news', label: 'News' },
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
        <div className="brand">
          <span className="brand-mark">FH</span>
          <span>Football Hub</span>
        </div>
        <nav className="nav" aria-label="Main">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="nav-link" onClick={close}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <p className="sidebar-note">Sample data is always labelled.</p>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}