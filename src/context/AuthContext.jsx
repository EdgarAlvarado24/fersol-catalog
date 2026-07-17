import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { directus } from '@/lib/directus'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (directus.token) {
      directus
        .get('/users/me?fields=id,email,first_name,role')
        .then((res) => setUser(res.data))
        .catch(() => {
          directus.token = null
          setUser(null)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = useCallback(async (email, password) => {
    const data = await directus.login(email, password)
    setUser(data.user)
    return data.user
  }, [])

  const register = useCallback(async (name, email, password) => {
    await directus.register(email, password, name)
    return login(email, password)
  }, [login])

  const logout = useCallback(() => {
    directus.logout()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
