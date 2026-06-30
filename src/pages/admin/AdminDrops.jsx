import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useStore } from '../../context/StoreContext.jsx'
import { createDrop, updateDrop, deleteDrop, splitDrops } from '../../lib/store.js'
import { PlusIcon } from '../../components/Icons.jsx'
import CountdownTimer from '../../components/CountdownTimer.jsx'
import DropForm from './DropForm.jsx'
import { Modal } from './AdminProducts.jsx'

function Row({ drop, expired, onEdit, onDelete, busy }) {
  return (
    <div className="flex items-center gap-4 border-b border-border-subtle px-4 py-3 last:border-b-0">
      <div className="h-14 w-20 shrink-0 overflow-hidden bg-raised">
        <img
          src={drop.image}
          alt=""
          className={`h-full w-full object-cover ${expired ? 'opacity-50 grayscale' : ''}`}
          onError={(e) => (e.currentTarget.style.opacity = '0.2')}
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-sm text-primary">{drop.name}</p>
        {expired ? (
          <p className="font-mono text-[10px] uppercase tracking-widest text-dim">
            Expired {new Date(drop.expiresAt).toLocaleDateString()}
          </p>
        ) : (
          <div className="mt-1 scale-90 origin-left">
            <CountdownTimer targetDate={drop.expiresAt} />
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="border border-border-subtle px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-primary transition hover:border-accent-green hover:text-accent-green"
        >
          EDIT
        </button>
        <button
          onClick={onDelete}
          disabled={busy}
          className="border border-border-subtle px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted transition hover:border-red-500/60 hover:text-red-400 disabled:opacity-50"
        >
          {busy ? '…' : 'DEL'}
        </button>
      </div>
    </div>
  )
}

export default function AdminDrops() {
  const { drops, refresh } = useStore()
  const [editing, setEditing] = useState(null)
  const [busyId, setBusyId] = useState(null)
  const [, force] = useState(0)

  useEffect(() => {
    const id = setInterval(() => force((n) => n + 1), 15000)
    return () => clearInterval(id)
  }, [])

  const { active, past } = splitDrops(drops)

  const save = async (data) => {
    if (editing && editing !== 'new') await updateDrop(editing.id, data)
    else await createDrop(data)
    await refresh()
    setEditing(null)
  }

  const remove = async (d) => {
    if (!window.confirm(`Delete drop "${d.name}"?`)) return
    setBusyId(d.id)
    try {
      await deleteDrop(d.id)
      await refresh()
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold uppercase tracking-tight text-primary md:text-4xl">
            Drops
          </h1>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted">
            {active.length} live · {past.length} previous
          </p>
        </div>
        <button
          onClick={() => setEditing('new')}
          className="inline-flex items-center gap-2 bg-accent-green px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary"
        >
          <PlusIcon width="16" height="16" /> ADD DROP
        </button>
      </div>

      <h2 className="label-mono mb-3 text-accent-green">LIVE / UPCOMING</h2>
      <div className="mb-10 border border-border-subtle">
        {active.length === 0 ? (
          <p className="px-4 py-8 text-center font-mono text-xs text-dim">
            No live drops. Add one with a future expiry.
          </p>
        ) : (
          active.map((d) => (
            <Row
              key={d.id}
              drop={d}
              expired={false}
              busy={busyId === d.id}
              onEdit={() => setEditing(d)}
              onDelete={() => remove(d)}
            />
          ))
        )}
      </div>

      <h2 className="label-mono mb-3 text-muted">PREVIOUS (EXPIRED)</h2>
      <div className="border border-border-subtle">
        {past.length === 0 ? (
          <p className="px-4 py-8 text-center font-mono text-xs text-dim">
            Nothing expired yet.
          </p>
        ) : (
          past.map((d) => (
            <Row
              key={d.id}
              drop={d}
              expired
              busy={busyId === d.id}
              onEdit={() => setEditing(d)}
              onDelete={() => remove(d)}
            />
          ))
        )}
      </div>

      <AnimatePresence>
        {editing && (
          <Modal
            title={editing === 'new' ? 'Add Drop' : 'Edit Drop'}
            onClose={() => setEditing(null)}
          >
            <DropForm
              initial={editing === 'new' ? null : editing}
              onSave={save}
              onCancel={() => setEditing(null)}
            />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}
