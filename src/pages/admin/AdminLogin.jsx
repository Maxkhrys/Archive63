import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import Logo from '../../components/Logo.jsx'

export default function AdminLogin() {
  const { signIn, usingSupabaseAuth } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const err = await signIn(email, password)
    setBusy(false)
    if (err) setError(err)
  }

  return (
    <div className="grid min-h-screen place-items-center bg-void px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo className="h-10" />
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
            Admin
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4 border border-border-subtle bg-surface p-7">
          <div>
            <label className="label-mono mb-2 block text-muted">EMAIL</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              placeholder="you@archive63.ie"
              className="w-full border border-border-subtle bg-transparent px-3 py-2.5 font-mono text-xs text-primary placeholder:text-dim focus:border-accent-green focus:outline-none"
            />
          </div>
          <div>
            <label className="label-mono mb-2 block text-muted">PASSWORD</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full border border-border-subtle bg-transparent px-3 py-2.5 font-mono text-xs text-primary placeholder:text-dim focus:border-accent-green focus:outline-none"
            />
          </div>
          {error && <p className="font-mono text-[10px] text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="w-full bg-accent-green py-3 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary disabled:opacity-50"
          >
            {busy ? 'SIGNING IN…' : 'SIGN IN'}
          </button>

          {!usingSupabaseAuth && (
            <p className="border-t border-border-subtle pt-3 font-mono text-[10px] leading-relaxed text-dim">
              Demo mode (Supabase not configured). Password:{' '}
              <span className="text-accent-green">archive63</span>
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
