import { Link } from 'react-router-dom'
import { Activity, Calendar, Pill, Shield } from 'lucide-react'

export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <span className="logo">MedCare</span>
        <Link to="/login" className="btn btn-primary btn-sm">Open app</Link>
      </nav>
      <section className="hero">
        <p className="hero-label">Medical app · iOS & Android</p>
        <h1>Healthcare in your pocket</h1>
        <p className="hero-sub">Appointments, medications, health records, and vitals — simple, reliable, and built for patients.</p>
        <Link to="/login" className="btn btn-primary">Try demo</Link>
      </section>
      <section className="features">
        {[
          { icon: Calendar, title: 'Appointments', desc: 'Book video or in-person visits with trusted doctors.' },
          { icon: Pill, title: 'Medications', desc: 'Track prescriptions, doses, and daily reminders.' },
          { icon: Activity, title: 'Health vitals', desc: 'Monitor heart rate, BP, glucose, and trends.' },
          { icon: Shield, title: 'Secure records', desc: 'Lab results and reports in one private place.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="feature-card">
            <div className="feature-icon"><Icon size={22} /></div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </section>
      <footer className="landing-footer">MedCare · Medical app demo</footer>
    </div>
  )
}
