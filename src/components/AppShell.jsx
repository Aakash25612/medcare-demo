import { NavLink, Outlet } from 'react-router-dom'
import { Calendar, FileText, Home, Pill, User } from 'lucide-react'

const tabs = [
  { to: '/app', label: 'Home', icon: Home, end: true },
  { to: '/app/appointments', label: 'Visits', icon: Calendar },
  { to: '/app/meds', label: 'Meds', icon: Pill },
  { to: '/app/records', label: 'Records', icon: FileText },
  { to: '/app/profile', label: 'Profile', icon: User },
]

export default function AppShell() {
  return (
    <div className="app-shell">
      <div className="app-content"><Outlet /></div>
      <nav className="bottom-nav">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
            <Icon size={22} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
