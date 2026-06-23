import { Bell, ChevronRight, LogOut, Shield } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function Profile() {
  const { currentUser, logout } = useApp()
  const navigate = useNavigate()

  const menu = [
    { icon: Bell, label: 'Notifications & reminders' },
    { icon: Shield, label: 'Privacy & security' },
  ]

  return (
    <div className="mobile-page">
      <header className="page-header"><h1>Profile</h1></header>

      <div className="profile-card">
        <div className="avatar large">{currentUser.avatar}</div>
        <strong>{currentUser.name}</strong>
        <span>{currentUser.email}</span>
        <div className="profile-tags">
          <span>Age {currentUser.age}</span>
          <span>Blood {currentUser.bloodType}</span>
        </div>
      </div>

      <nav className="menu-list">
        {menu.map(({ icon: Icon, label }) => (
          <button key={label} type="button" className="menu-row">
            <Icon size={20} />
            <span>{label}</span>
            <ChevronRight size={18} />
          </button>
        ))}
        <button type="button" className="menu-row danger" onClick={() => { logout(); navigate('/') }}>
          <LogOut size={20} />
          <span>Sign out</span>
        </button>
      </nav>

      <p className="version">MedCare v1.0 · Demo</p>
    </div>
  )
}
