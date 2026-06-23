import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import AppShell from './components/AppShell'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Home from './pages/app/Home'
import Appointments from './pages/app/Appointments'
import Medications from './pages/app/Medications'
import Records from './pages/app/Records'
import Profile from './pages/app/Profile'
import BookDoctor from './pages/app/BookDoctor'

function Guard({ children }) {
  const { currentUser } = useApp()
  if (!currentUser) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/app" element={<Guard><AppShell /></Guard>}>
            <Route index element={<Home />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="meds" element={<Medications />} />
            <Route path="records" element={<Records />} />
            <Route path="profile" element={<Profile />} />
            <Route path="book" element={<BookDoctor />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
