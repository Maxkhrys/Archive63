import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '../../context/StoreContext.jsx'
import { createProduct, updateProduct, deleteProduct } from '../../lib/store.js'
import { formatPrice } from '../../lib/format.js'
import { CloseIcon, PlusIcon } from '../../components/Icons.jsx'
import ProductForm from './ProductForm.jsx'

export default function AdminProducts() {
  const { products, refresh } = useStore()
  const [editing, setEditing] = useState(null) // product | 'new' | null
  const [busyId, setBusyId] = useState(null)

  const save = async (data) => {
    if (editing && editing !== 'new') await updateProduct(editing.id, data)
    else await createProduct(data)
    await refresh()
    setEditing(null)
  }

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.name}"? This can't be undone.`)) return
    setBusyId(p.id)
    try {
      await deleteProduct(p.id)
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
            Clothes
          </h1>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted">
            {products.length} pieces
          </p>
        </div>
        <button
          onClick={() => setEditing('new')}
          className="inline-flex items-center gap-2 bg-accent-green px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary"
        >
          <PlusIcon width="16" height="16" /> ADD PIECE
        </button>
      </div>

      <div className="overflow-hidden border border-border-subtle">
        {products.map((p, i) => (
          <div
            key={p.id}
            className={`flex items-center gap-4 px-4 py-3 ${
              i % 2 ? 'bg-surface' : 'bg-void'
            }`}
          >
            <div className="h-14 w-11 shrink-0 overflow-hidden bg-raised">
              <img
                src={p.image}
                alt=""
                className="h-full w-full object-cover"
                onError={(e) => (e.currentTarget.style.opacity = '0.2')}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-sm text-primary">{p.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {p.brand} · {p.category} · {p.productCode || '—'}
              </p>
            </div>
            <div className="hidden items-center gap-1.5 sm:flex">
              {p.isNew && <Tag>NEW</Tag>}
              {p.isDrop && <Tag>DROP</Tag>}
              {p.isSoldOut && <Tag muted>SOLD OUT</Tag>}
              {p.condition !== 'New' && <Tag>VINTAGE</Tag>}
            </div>
            <div className="w-20 text-right font-mono text-xs text-primary">
              {formatPrice(p.price)}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(p)}
                className="border border-border-subtle px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-primary transition hover:border-accent-green hover:text-accent-green"
              >
                EDIT
              </button>
              <button
                onClick={() => remove(p)}
                disabled={busyId === p.id}
                className="border border-border-subtle px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted transition hover:border-red-500/60 hover:text-red-400 disabled:opacity-50"
              >
                {busyId === p.id ? '…' : 'DEL'}
              </button>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <p className="px-4 py-10 text-center font-mono text-xs text-dim">
            No pieces yet — add your first.
          </p>
        )}
      </div>

      <AnimatePresence>
        {editing && (
          <Modal
            title={editing === 'new' ? 'Add Piece' : 'Edit Piece'}
            onClose={() => setEditing(null)}
          >
            <ProductForm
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

function Tag({ children, muted }) {
  return (
    <span
      className={`px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest ${
        muted ? 'border border-dim/60 text-muted' : 'bg-accent-green/15 text-accent-green'
      }`}
    >
      {children}
    </span>
  )
}

export function Modal({ title, children, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[200] overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div onClick={onClose} className="absolute inset-0 bg-void/80 backdrop-blur-sm" />
      <div className="relative mx-auto my-10 w-full max-w-2xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="border border-border-subtle bg-surface p-6 md:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-primary">
              {title}
            </h2>
            <button onClick={onClose} aria-label="Close" className="text-muted hover:text-primary">
              <CloseIcon />
            </button>
          </div>
          {children}
        </motion.div>
      </div>
    </motion.div>
  )
}
