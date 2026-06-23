import { medications } from '../../data/mockData'

export default function Medications() {
  return (
    <div className="mobile-page">
      <header className="page-header"><h1>Medications</h1></header>

      <div className="info-banner">
        <strong>3 active prescriptions</strong>
        <span>Tap a medication for dosage details</span>
      </div>

      {medications.map((m) => (
        <div key={m.id} className="med-card">
          <div className="med-icon">💊</div>
          <div className="med-info">
            <strong>{m.name}</strong>
            <span>{m.dose} · {m.schedule}</span>
            <div className="med-bar">
              <div className="med-fill" style={{ width: `${(m.remaining / 30) * 100}%` }} />
            </div>
            <small>{m.daysLeft} days supply remaining</small>
          </div>
          <button type="button" className="btn btn-secondary btn-sm">Refill</button>
        </div>
      ))}

      <button type="button" className="btn btn-outline btn-full">Add medication</button>
    </div>
  )
}
