import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase.js'

const AuthContext = createContext(null)

// Local fallback gate (used only when Supabase is NOT configured) so the admin
// panel is testable without a backend. NOT secure — replace by configuring
// Supabase Auth, which is what runs in production.
const LOCAL_PASSWORD = 'archive63'
const LS_LOCAL_AUTH = 'archive63_admin_local_auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let sub
    if (isSupabaseConfigured) {
      supabase.auth.getSession().then(({ data }) => {
        setUser(data.session?.user ?? null)
        setReady(true)
      })
      const res = supabase.auth.onAuthStateChange((_e, session) => {
        setUser(session?.user ?? null)
      })
      sub = res.data.subscription
    } else {
      const ok = localStorage.getItem(LS_LOCAL_AUTH) === '1'
      setUser(ok ? { email: 'local-admin', local: true } : null)
      setReady(true)
    }
    return () => sub?.unsubscribe?.()
  }, [])

  const signIn = async (email, password) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) return error.message
      return null
    }
    if (password === LOCAL_PASSWORD) {
      localStorage.setItem(LS_LOCAL_AUTH, '1')
      setUser({ email: email || 'local-admin', local: true })
      return null
    }
    return 'Incorrect password (local demo password: archive63)'
  }

  const signOut = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut()
    } else {
      localStorage.removeItem(LS_LOCAL_AUTH)
      setUser(null)
    }
  }

  const value = useMemo(
    () => ({ user, ready, signIn, signOut, usingSupabaseAuth: isSupabaseConfigured }),
    [user, ready]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
