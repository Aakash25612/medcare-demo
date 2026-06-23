import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { doctors } from '../../data/mockData'

export default function BookDoctor() {
  const [step, setStep] = useState(1)
  const [selected, setSelected] = useState(null)

  if (step === 2 && selected) {
    return (
      <div className="mobile-page">
        <header className="page-header">
          <button type="button" className="back-btn" onClick={() => setStep(1)}>← Back</button>
          <h1>Confirm booking</h1>
        </header>
        <div className="confirm-card">
          <strong>{selected.name}</strong>
          <span>{selected.specialty}</span>
          <div className="confirm-row"><span>Date</span><strong>Jun 28, 2026</strong></div>
          <div className="confirm-row"><span>Time</span><strong>10:00 AM</strong></div>
          <div className="confirm-row"><span>Type</span><strong>Video call</strong></div>
          <div className="confirm-row"><span>Fee</span><strong>{selected.fee}</strong></div>
        </div>
        <button type="button" className="btn btn-primary btn-full">Confirm appointment</button>
        <Link to="/app/appointments" className="link-center">View all appointments</Link>
      </div>
    )
  }

  return (
    <div className="mobile-page">
      <header className="page-header">
        <Link to="/app" className="back-btn">← Back</Link>
        <h1>Find a doctor</h1>
      </header>

      <input type="search" className="search-input" placeholder="Search specialty or name..." />

      {doctors.map((d) => (
        <button key={d.id} type="button" className="doctor-card" onClick={() => { setSelected(d); setStep(2) }}>
          <div className="doctor-avatar">{d.name.split(' ')[1][0]}</div>
          <div className="doctor-info">
            <strong>{d.name}</strong>
            <span>{d.specialty}</span>
            <span className="rating"><Star size={12} fill="currentColor" /> {d.rating} · Available {d.available}</span>
          </div>
          <span className="doctor-fee">{d.fee}</span>
        </button>
      ))}
    </div>
  )
}
