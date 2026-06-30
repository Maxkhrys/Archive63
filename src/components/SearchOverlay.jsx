import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '../context/StoreContext.jsx'
import { formatPrice } from '../lib/format.js'
import { CloseIcon, SearchIcon } from './Icons.jsx'

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const { products } = useStore()

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products
      .filter((p) =>
        [p.name, p.brand, p.category, p.condition]
          .join(' ')
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6)
  }, [query, products])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] bg-void/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="mx-auto max-w-3xl px-6 pt-24">
            <div className="flex items-center justify-between">
              <span className="label-mono text-accent-green">SEARCH THE ARCHIVE</span>
              <button
                onClick={onClose}
                aria-label="Close search"
                className="text-muted transition hover:text-primary"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-3 border-b border-border-subtle pb-4">
              <SearchIcon className="text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Brand, piece, or category…"
                className="w-full bg-transparent font-display text-2xl text-primary placeholder:text-dim focus:outline-none md:text-4xl"
              />
            </div>

            <div className="mt-6 space-y-1">
              {query && results.length === 0 && (
                <p className="label-mono text-muted">NO PIECES FOUND</p>
              )}
              {results.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  onClick={onClose}
                  className="group flex items-center justify-between border-b border-border-subtle/60 py-3 transition hover:px-2"
                >
                  <div className="flex items-center gap-4">
                    <span className="label-mono text-dim group-hover:text-accent-green">
                      {p.productCode}
                    </span>
                    <span>
                      <span className="block font-display text-lg text-primary">
                        {p.name}
                      </span>
                      <span className="label-mono text-muted">{p.brand}</span>
                    </span>
                  </div>
                  <span className="font-mono text-sm text-primary">
                    {formatPrice(p.price)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
