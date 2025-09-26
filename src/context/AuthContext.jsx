import { createContext, useContext, useEffect, useState } from 'react'
const AuthCtx = createContext(null)

export function AuthProvider({children}) {
  const [authed, setAuthed] = useState(false)
  useEffect(() => { setAuthed(localStorage.getItem('authed') === 'true') }, [])
  const login = () => { localStorage.setItem('authed','true'); setAuthed(true) }
  const logout = () => { localStorage.removeItem('authed'); setAuthed(false) }
  return <AuthCtx.Provider value={{ authed, login, logout }}>{children}</AuthCtx.Provider>
}
export const useAuth = () => useContext(AuthCtx)
