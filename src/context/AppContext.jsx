import { createContext, useContext, useMemo, useState } from 'react'
import { user } from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)

  const login = (email, password) => {
    if (email === user.email && password === user.password) {
      setCurrentUser(user)
      return { ok: true }
    }
    return { ok: false, error: 'Invalid email or password' }
  }

  const logout = () => setCurrentUser(null)

  const value = useMemo(() => ({ currentUser, login, logout }), [currentUser])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must use AppProvider')
  return ctx
}
