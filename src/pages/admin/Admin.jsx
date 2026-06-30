import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { usingSupabase } from '../../lib/store.js'
import Logo from '../../components/Logo.jsx'
import AdminLogin from './AdminLogin.jsx'
import AdminProducts from './AdminProducts.jsx'
import AdminDrops from './AdminDrops.jsx'

const NAV = [
  { to: '/admin/products', label: 'CLOTHES' },
  { to: '/admin/drops', label: 'DROPS' },
]

function Sidebar() {
  const { user, signOut } = useAuth()
  return (
    <aside className="flex w-full shrink-0 flex-col gap-1 border-b border-border-subtle bg-surface p-5 md:h-screen md:w-60 md:border-b-0 md:border-r">
      <NavLink to="/" className="mb-6 inline-block">
        <Logo className="h-8" />
      </NavLink>
      <p className="label-mono mb-3 text-dim">MANAGE</p>
      {NAV.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-widest transition ${
              isActive
                ? 'bg-accent-green/10 text-accent-green'
                : 'text-muted hover:text-primary'
            }`
          }
        >
          {n.label}
        </NavLink>
      ))}

      <div className="mt-auto hidden pt-6 md:block">
        <p className="truncate font-mono text-[10px] text-dim">{user?.email}</p>
        {!usingSupabase && (
          <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-dim">
            Local demo data
          </p>
        )}
        <button
          onClick={signOut}
          className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted hover:text-primary"
        >
          ← Sign out
        </button>
      </div>
    </aside>
  )
}

export default function Admin() {
  const { user, ready } = useAuth()

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center bg-void">
        <span className="label-mono animate-pulse text-muted">LOADING…</span>
      </div>
    )
  }

  if (!user) return <AdminLogin />

  return (
    <div className="min-h-screen bg-void md:flex">
      <Sidebar />
      <main className="flex-1 px-5 py-8 md:px-10 md:py-12">
        <div className="mx-auto max-w-4xl">
          <Routes>
            <Route path="/admin" element={<Navigate to="/admin/products" replace />} />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/admin/drops" element={<AdminDrops />} />
            <Route path="*" element={<Navigate to="/admin/products" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
