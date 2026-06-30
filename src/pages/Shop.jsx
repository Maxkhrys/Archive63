import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '../context/StoreContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { CloseIcon } from '../components/Icons.jsx'

const CATEGORIES = ['All', 'Outerwear', 'Tops', 'Bottoms', 'Accessories']
const TYPES = ['All', 'New', 'Vintage', 'Drops']
const SORTS = [
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price ↑' },
  { id: 'price-desc', label: 'Price ↓' },
]
const SIZES = ['XS', 'S', 'M', 'L', 'XL']

function FilterGroup({ label, children }) {
  return (
    <div className="border-b border-border-subtle pb-6">
      <h3 className="label-mono mb-4 text-accent-green">{label}</h3>
      {children}
    </div>
  )
}

function Radio({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`block w-full text-left font-mono text-xs uppercase tracking-wider transition ${
        active ? 'text-primary' : 'text-muted hover:text-primary'
      }`}
    >
      <span className="mr-2 text-accent-green">{active ? '—' : ''}</span>
      {children}
    </button>
  )
}

function Filters({ state, set }) {
  const { category, type, sort, sizes } = state
  return (
    <div className="space-y-6">
      <FilterGroup label="CATEGORY">
        <div className="space-y-2.5">
          {CATEGORIES.map((c) => (
            <Radio key={c} active={category === c} onClick={() => set({ category: c })}>
              {c}
            </Radio>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="TYPE">
        <div className="space-y-2.5">
          {TYPES.map((t) => (
            <Radio key={t} active={type === t} onClick={() => set({ type: t })}>
              {t}
            </Radio>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="SORT">
        <div className="space-y-2.5">
          {SORTS.map((s) => (
            <Radio key={s.id} active={sort === s.id} onClick={() => set({ sort: s.id })}>
              {s.label}
            </Radio>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="SIZE">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => {
            const on = sizes.includes(s)
            return (
              <button
                key={s}
                onClick={() =>
                  set({
                    sizes: on ? sizes.filter((x) => x !== s) : [...sizes, s],
                  })
                }
                className={`h-9 w-9 border font-mono text-[11px] transition ${
                  on
                    ? 'border-accent-green bg-accent-green/10 text-accent-green'
                    : 'border-border-subtle text-muted hover:border-primary hover:text-primary'
                }`}
              >
                {s}
              </button>
            )
          })}
        </div>
      </FilterGroup>
    </div>
  )
}

export default function Shop() {
  const [state, setState] = useState({
    category: 'All',
    type: 'All',
    sort: 'newest',
    sizes: [],
  })
  const [sheetOpen, setSheetOpen] = useState(false)
  const { products: allProducts } = useStore()
  const set = (patch) => setState((s) => ({ ...s, ...patch }))

  const filtered = useMemo(() => {
    let list = [...allProducts]
    const { category, type, sort, sizes } = state

    if (category !== 'All') list = list.filter((p) => p.category === category)
    if (type === 'New') list = list.filter((p) => p.condition === 'New')
    if (type === 'Vintage') list = list.filter((p) => p.condition !== 'New')
    if (type === 'Drops') list = list.filter((p) => p.isDrop)
    if (sizes.length)
      list = list.filter((p) =>
        sizes.some((s) => p.sizes && p.sizes[s] === true)
      )

    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    else list.sort((a, b) => Number(b.isNew) - Number(a.isNew))

    return list
  }, [state, allProducts])

  const activeCount =
    (state.category !== 'All' ? 1 : 0) +
    (state.type !== 'All' ? 1 : 0) +
    state.sizes.length

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border-subtle px-6 pb-10 pt-14 md:px-10 md:pb-12 md:pt-16">
        <h1 className="font-display text-6xl font-bold uppercase tracking-tight text-primary md:text-8xl">
          The Archive
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {filtered.length} OF {allProducts.length} PIECES
        </p>
      </section>

      <div className="mx-auto flex max-w-edge gap-10 px-6 py-10 md:px-10">
        {/* Desktop sidebar */}
        <aside className="hidden w-[240px] shrink-0 md:block">
          <div className="sticky top-28">
            <Filters state={state} set={set} />
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          {/* Mobile filter trigger */}
          <button
            onClick={() => setSheetOpen(true)}
            className="mb-5 w-full border border-border-subtle py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary md:hidden"
          >
            FILTERS{activeCount ? ` (${activeCount})` : ''} + SORT
          </button>

          {filtered.length === 0 ? (
            <div className="grid min-h-[40vh] place-items-center">
              <p className="label-mono text-muted">NO PIECES MATCH THESE FILTERS</p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.25) }}
                  >
                    <ProductCard product={p} index={0} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            className="fixed inset-0 z-[125] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              onClick={() => setSheetOpen(false)}
              className="absolute inset-0 bg-void/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl border-t border-border-subtle bg-surface p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="label-mono text-primary">FILTER &amp; SORT</h2>
                <button
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close filters"
                  className="text-muted"
                >
                  <CloseIcon />
                </button>
              </div>
              <Filters state={state} set={set} />
              <button
                onClick={() => setSheetOpen(false)}
                className="mt-6 w-full bg-accent-green py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-void"
              >
                SHOW {filtered.length} PIECES
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
