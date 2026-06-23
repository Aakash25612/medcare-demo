import { Link } from 'react-router-dom'
import { Activity, Calendar, ChevronRight, Heart, Video } from 'lucide-react'
import { appointments, reminders, vitals } from '../../data/mockData'
import { useApp } from '../../context/AppContext'

export default function Home() {
  const { currentUser } = useApp()
  const next = appointments.find((a) => a.status === 'upcoming')

  return (
    <div className="mobile-page">
      <header className="home-header">
        <div>
          <p className="greeting">Good afternoon</p>
          <h1>{currentUser.name.split(' ')[0]}</h1>
        </div>
        <div className="avatar">{currentUser.avatar}</div>
      </header>

      {next && (
        <Link to="/app/appointments" className="next-appointment">
          <div className="next-icon"><Video size={20} /></div>
          <div>
            <strong>Upcoming visit</strong>
            <span>{next.doctor} · {next.time} today</span>
          </div>
          <ChevronRight size={18} />
        </Link>
      )}

      <section className="section">
        <div className="section-head">
          <h2>Vitals</h2>
          <Link to="/app/records" className="link-sm">History</Link>
        </div>
        <div className="vitals-grid">
          <div className="vital-card">
            <Heart size={18} className="vital-icon" />
            <strong>{vitals.heartRate.value}</strong>
            <span>{vitals.heartRate.unit}</span>
            <small>Heart rate</small>
          </div>
          <div className="vital-card">
            <Activity size={18} className="vital-icon" />
            <strong>{vitals.bloodPressure.value}</strong>
            <span>{vitals.bloodPressure.unit}</span>
            <small>Blood pressure</small>
          </div>
          <div className="vital-card">
            <strong>{vitals.glucose.value}</strong>
            <span>{vitals.glucose.unit}</span>
            <small>Glucose</small>
          </div>
          <div className="vital-card">
            <strong>{vitals.weight.value}</strong>
            <span>{vitals.weight.unit}</span>
            <small>Weight</small>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Today's meds</h2>
          <Link to="/app/meds" className="link-sm">All</Link>
        </div>
        {reminders.map((r, i) => (
          <div key={i} className={`reminder-row ${r.done ? 'done' : ''}`}>
            <span className={`check ${r.done ? 'checked' : ''}`} />
            <div>
              <strong>{r.text}</strong>
              <span>{r.time}</span>
            </div>
          </div>
        ))}
      </section>

      <Link to="/app/book" className="cta-card">
        <Calendar size={20} />
        <span>Book a new appointment</span>
        <ChevronRight size={18} />
      </Link>
    </div>
  )
}
