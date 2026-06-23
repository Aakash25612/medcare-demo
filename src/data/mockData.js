export const platform = { name: 'MedCare', tagline: 'Your health, simplified' }

export const user = {
  name: 'Sarah Mitchell',
  email: 'patient@demo.com',
  password: 'demo123',
  age: 34,
  bloodType: 'O+',
  avatar: 'S',
}

export const vitals = {
  heartRate: { value: 72, unit: 'bpm', status: 'normal', trend: 'stable' },
  bloodPressure: { value: '118/76', unit: 'mmHg', status: 'normal', trend: 'stable' },
  glucose: { value: 98, unit: 'mg/dL', status: 'normal', trend: 'down' },
  weight: { value: 62, unit: 'kg', status: 'normal', trend: 'stable' },
}

export const appointments = [
  { id: 'a1', doctor: 'Dr. Emily Chen', specialty: 'General Physician', date: 'Today', time: '2:30 PM', type: 'Video call', status: 'upcoming' },
  { id: 'a2', doctor: 'Dr. James Wilson', specialty: 'Cardiologist', date: 'Jun 28', time: '10:00 AM', type: 'In-person', status: 'scheduled' },
  { id: 'a3', doctor: 'Dr. Emily Chen', specialty: 'General Physician', date: 'Jun 15', time: '3:00 PM', type: 'Video call', status: 'completed' },
]

export const medications = [
  { id: 'm1', name: 'Lisinopril', dose: '10mg', schedule: 'Once daily · Morning', remaining: 18, daysLeft: 18 },
  { id: 'm2', name: 'Metformin', dose: '500mg', schedule: 'Twice daily · With meals', remaining: 42, daysLeft: 21 },
  { id: 'm3', name: 'Vitamin D3', dose: '1000 IU', schedule: 'Once daily · Morning', remaining: 30, daysLeft: 30 },
]

export const records = [
  { id: 'r1', title: 'Annual checkup report', date: 'May 12, 2026', type: 'Lab results', provider: 'City Medical Lab' },
  { id: 'r2', title: 'Chest X-ray', date: 'Mar 8, 2026', type: 'Imaging', provider: 'Metro Hospital' },
  { id: 'r3', title: 'Blood panel — CBC', date: 'May 12, 2026', type: 'Lab results', provider: 'City Medical Lab' },
]

export const doctors = [
  { id: 'd1', name: 'Dr. Emily Chen', specialty: 'General Physician', rating: 4.9, available: 'Today', fee: '$45' },
  { id: 'd2', name: 'Dr. James Wilson', specialty: 'Cardiologist', rating: 4.8, available: 'Tomorrow', fee: '$75' },
  { id: 'd3', name: 'Dr. Priya Patel', specialty: 'Dermatologist', rating: 4.7, available: 'Jun 26', fee: '$60' },
]

export const reminders = [
  { time: '8:00 AM', text: 'Take Lisinopril 10mg', done: true },
  { time: '8:00 AM', text: 'Take Vitamin D3', done: true },
  { time: '12:30 PM', text: 'Take Metformin 500mg', done: false },
  { time: '6:30 PM', text: 'Take Metformin 500mg', done: false },
]
