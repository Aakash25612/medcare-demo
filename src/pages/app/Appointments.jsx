import { Link } from 'react-router-dom'
import { Calendar, MapPin, Video } from 'lucide-react'
import { appointments } from '../../data/mockData'

export default function Appointments() {
  const upcoming = appointments.filter((a) => a.status !== 'completed')
  const past = appointments.filter((a) => a.status === 'completed')

  return (
    <div className="mobile-page">
      <header className="page-header"><h1>Appointments</h1></header>

      <Link to="/app/book" className="btn btn-primary btn-full">+ Book appointment</Link>

      <section className="section">
        <h2 className="section-title">Upcoming</h2>
        {upcoming.map((a) => (
          <div key={a.id} className="appt-card">
            <div className="appt-date">
              <strong>{a.date === 'Today' ? 'Today' : a.date.split(' ')[1]}</strong>
              <span>{a.date === 'Today' ? a.time.split(' ')[0] : a.date.split(' ')[0]}</span>
            </div>
            <div className="appt-info">
              <strong>{a.doctor}</strong>
              <span>{a.specialty}</span>
              <span className="appt-type">{a.type === 'Video call' ? <Video size={12} /> : <MapPin size={12} />} {a.type}</span>
            </div>
            <span className="appt-time">{a.time}</span>
          </div>
        ))}
      </section>

      <section className="section">
        <h2 className="section-title">Past visits</h2>
        {past.map((a) => (
          <div key={a.id} className="appt-card past">
            <div className="appt-info">
              <strong>{a.doctor}</strong>
              <span>{a.date} · {a.time}</span>
            </div>
            <button type="button" className="btn btn-ghost btn-sm">View notes</button>
          </div>
        ))}
      </section>
    </div>
  )
}
