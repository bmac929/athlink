import { createContext, useContext, useState } from 'react'
import athletes from '../data/athletes'
import alumni from '../data/alumni'
import companies from '../data/companies'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [role, setRole] = useState(null) // 'athlete' | 'alumni' | 'partner'
  const [currentUser, setCurrentUser] = useState(null)

  const login = (selectedRole, userId) => {
    setRole(selectedRole)
    if (selectedRole === 'athlete') {
      setCurrentUser(userId ? athletes.find(a => a.id === userId) : athletes[0])
    } else if (selectedRole === 'alumni') {
      setCurrentUser(userId ? alumni.find(a => a.id === userId) : alumni[0])
    } else if (selectedRole === 'partner') {
      setCurrentUser(userId ? companies.find(c => c.id === userId) : companies[0])
    }
  }

  const logout = () => {
    setRole(null)
    setCurrentUser(null)
  }

  return (
    <AuthContext.Provider value={{ role, currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
