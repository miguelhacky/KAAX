import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const STORAGE_KEY = 'kaax-demo-session'
const AuthContext = createContext(null)

function readSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || window.sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function displayName(email) {
  const base = email.split('@')[0].replace(/[._-]+/g, ' ').trim()
  if (!base) return 'Visitante K’áax'
  return base
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession)

  const login = useCallback(({ email, remember }) => {
    const session = {
      email,
      name: displayName(email),
      loginAt: new Date().toISOString(),
      demo: true,
      remember: Boolean(remember),
    }
    const target = remember ? window.localStorage : window.sessionStorage
    const other = remember ? window.sessionStorage : window.localStorage
    target.setItem(STORAGE_KEY, JSON.stringify(session))
    other.removeItem(STORAGE_KEY)
    setUser(session)
    return session
  }, [])

  const logout = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY)
    window.sessionStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, login, logout, isAuthenticated: Boolean(user) }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return context
}
