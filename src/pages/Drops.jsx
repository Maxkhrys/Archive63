import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '../context/StoreContext.jsx'
import { splitDrops } from '../lib/store.js'
import CountdownTimer from '../components/CountdownTimer.jsx'
import Reveal from '../components/Reveal.jsx'
import { CloseIcon } from '../components/Icons.jsx'

function NotifyModal({ drop, onClose }) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const onSubmit = (e) => {
    e.preventDefault()
    const email = new FormData(e.currentTarget).get('email')
    console.log('[ARCHIVE63] notify for drop:', drop?.name, email)
    setDone(true)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[140] grid place-items-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div onClick={onClose} className="absolute inset-0 bg-void/80 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        className="relative w-full max-w-md border border-border-subtle bg-surface p-8"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 text-muted hover:text-primary"
        >
          <CloseIcon />
        </button>

        {done ? (
          <div className="py-6 text-center">
            <p className="font-display text-2xl font-bold uppercase text-primary">
              You're on the list
            </p>
            <p className="mt-2 text-sm text-muted">
              We'll email you the moment {drop?.name} drops.
            </p>
            <button
              onClick={onClose}
              className="mt-6 w-full bg-accent-green py-3 font-mono text-xs font-bold uppercase tracking-widest text-void"
            >
              CLOSE
            </button>
          </div>
        ) : (
          <>
            <span className="label-mono text-accent-green">GET NOTIFIED FOR THIS DROP</span>
            <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-tight text-primary">
              {drop?.name}
            </h3>
            <form onSubmit={onSubmit} className="mt-6">
              <input
                name="email"
                type="email"
                required
                placeholder="YOUR EMAIL"
                className="w-full border border-border-subtle bg-transparent px-4 py-3.5 font-mono text-xs uppercase tracking-wider text-primary placeholder:text-dim focus:border-accent-green focus:outline-none"
              />
              <button
                type="submit"
                className="mt-3 w-full bg-accent-green py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary"
              >
                NOTIFY ME
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

function ActiveDropCard({ drop, onNotify, index }) {
  return (
    <Reveal
      delay={index * 0.08}
      className="group relative overflow-hidden border border-border-subtle"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={drop.image}
          alt={drop.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
        <div className="absolute left-5 top-5">
          <span className="inline-flex items-center gap-2 bg-accent-green px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-void">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-void" />
            LIVE NOW
          </span>
        </div>
      </div>

      <div className="bg-surface p-6">
        <h3 className="font-display text-2xl font-bold uppercase leading-tight text-primary">
          {drop.name}
        </h3>
        {drop.blurb && <p className="mt-2 text-sm text-muted">{drop.blurb}</p>}
        <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-muted">
          Ends in
        </p>
        <div className="mt-2">
          <CountdownTimer targetDate={drop.expiresAt} />
        </div>
        <button
          onClick={() => onNotify(drop)}
          className="mt-6 w-full border border-border-subtle py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary transition hover:border-accent-green hover:text-accent-green"
        >
          NOTIFY ME
        </button>
      </div>
    </Reveal>
  )
}

export default function Drops() {
  const { drops } = useStore()
  const [notifyDrop, setNotifyDrop] = useState(null)
  const [, force] = useState(0)

  // Re-render periodically so a drop moves to "previous" the moment it expires.
  useEffect(() => {
    const id = setInterval(() => force((n) => n + 1), 15000)
    return () => clearInterval(id)
  }, [])

  const { active, past } = splitDrops(drops)

  return (
    <div className="px-6 py-14 md:px-10 md:py-16">
      {/* Hero */}
      <section className="border-b border-border-subtle pb-12">
        <h1 className="font-display text-[clamp(4rem,15vw,11rem)] font-bold uppercase leading-[0.85] tracking-tight text-primary">
          DROPS
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-accent-green">
          LIMITED. NEVER RESTOCKED.
        </p>
      </section>

      {/* Active */}
      <section className="py-14">
        <h2 className="label-mono mb-8 text-muted">ACTIVE DROPS</h2>
        {active.length === 0 ? (
          <p className="font-mono text-sm text-dim">
            No live drops right now — check back soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {active.map((d, i) => (
              <ActiveDropCard key={d.id} drop={d} index={i} onNotify={setNotifyDrop} />
            ))}
          </div>
        )}
      </section>

      {/* Past */}
      {past.length > 0 && (
        <section className="border-t border-border-subtle py-14">
          <h2 className="label-mono mb-8 text-muted">PREVIOUS DROPS</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {past.map((d, i) => (
              <Reveal
                key={d.id}
                delay={i * 0.06}
                className="relative aspect-[16/10] overflow-hidden border border-border-subtle"
              >
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-50 grayscale"
                  onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                />
                <div className="absolute inset-0 grid place-items-center bg-void/50">
                  <div className="text-center">
                    <span className="font-display text-3xl font-bold uppercase tracking-tight text-primary/80">
                      SOLD OUT
                    </span>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                      {d.name}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <AnimatePresence>
        {notifyDrop && (
          <NotifyModal drop={notifyDrop} onClose={() => setNotifyDrop(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
