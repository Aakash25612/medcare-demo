import { FileText } from 'lucide-react'
import { records } from '../../data/mockData'

export default function Records() {
  return (
    <div className="mobile-page">
      <header className="page-header"><h1>Health records</h1></header>

      <div className="upload-card">
        <strong>Upload a document</strong>
        <span>Lab results, prescriptions, imaging reports</span>
        <button type="button" className="btn btn-secondary btn-sm">Choose file</button>
      </div>

      {records.map((r) => (
        <div key={r.id} className="record-card">
          <div className="record-icon"><FileText size={20} /></div>
          <div>
            <strong>{r.title}</strong>
            <span>{r.type} · {r.provider}</span>
            <small>{r.date}</small>
          </div>
        </div>
      ))}
    </div>
  )
}
