import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import products from '../data/products.json'
import { activeDrops } from '../data/drops.js'
import ProductCard from '../components/ProductCard.jsx'
import Reveal from '../components/Reveal.jsx'
import CountdownTimer from '../components/CountdownTimer.jsx'
import { ArrowIcon } from '../components/Icons.jsx'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

const HERO_IMG =
  'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1100&q=80'
const EDITORIAL_IMG =
  'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=80'
const LOOK_IMGS = [
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=900&q=80',
]

function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-50, 50])

  const words = [
    { text: 'THE', cls: 'text-muted font-light text-[clamp(2rem,8vw,5rem)]' },
    { text: 'ARCHIVE', cls: 'text-primary font-bold text-[clamp(4rem,13vw,12rem)]' },
    { text: '63', cls: 'text-accent-green font-bold text-[clamp(4rem,13vw,12rem)]' },
  ]

  return (
    <section
      ref={ref}
      className="relative grid min-h-[92vh] grid-cols-1 md:grid-cols-[55%_45%]"
    >
      {/* Left text */}
      <div className="flex flex-col justify-center px-6 pb-10 pt-14 md:px-10 md:pb-0 md:pt-0">
        <div className="leading-[0.85]">
          {words.map((w, i) => (
            <motion.h1
              key={w.text}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`block font-display uppercase tracking-tight ${w.cls}`}
            >
              {w.text}
            </motion.h1>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted"
        >
          CURATED DESIGNER &amp; VINTAGE — KILCOOLE, WICKLOW
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Link
            to="/shop"
            className="bg-accent-green px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary"
          >
            SHOP NOW
          </Link>
          <Link
            to="/drops"
            className="border border-accent-green px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-accent-green transition hover:bg-accent-green hover:text-void"
          >
            VIEW DROPS
          </Link>
        </motion.div>
      </div>

      {/* Right image */}
      <div className="relative min-h-[50vh] overflow-hidden border-l border-border-subtle md:min-h-full">
        <motion.div style={reduce ? undefined : { y }} className="absolute inset-0 -top-12 -bottom-12">
          <div className="grain-soft h-full w-full">
            <img
              src={HERO_IMG}
              alt="Archive63 editorial"
              className="h-full w-full object-cover"
              onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
            />
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-void/40 to-transparent" />
      </div>
    </section>
  )
}

function SectionLabel({ children }) {
  return (
    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-accent-green">
      {children}
    </span>
  )
}

function FeaturedDrops() {
  return (
    <section className="border-t border-border-subtle px-6 py-16 md:px-10 md:py-20">
      <Reveal>
        <SectionLabel>LATEST DROPS</SectionLabel>
      </Reveal>
      <div className="snap-x-mandatory hide-scrollbar mt-8 flex gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
        {activeDrops.map((d, i) => (
          <Reveal
            key={d.id}
            delay={i * 0.08}
            className="snap-start relative aspect-[3/4] w-[80%] shrink-0 overflow-hidden border border-border-subtle md:w-auto"
          >
            <Link to="/drops" className="group block h-full w-full">
              <img
                src={d.image}
                alt={d.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
              <div className="absolute left-4 top-4">
                {d.live ? (
                  <span className="inline-flex items-center gap-2 bg-accent-green px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-void">
                    LIVE NOW
                  </span>
                ) : (
                  <span className="border border-primary/60 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                    DROPPING SOON
                  </span>
                )}
              </div>
              <div className="absolute inset-x-4 bottom-4">
                <h3 className="font-display text-2xl font-bold uppercase leading-tight text-primary">
                  {d.name}
                </h3>
                <p className="mt-2 font-mono text-[11px] text-muted">{d.blurb}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function NewArrivals() {
  const items = products.filter((p) => p.isNew).slice(0, 4)
  return (
    <section className="border-t border-border-subtle px-6 py-16 md:px-10 md:py-20">
      <div className="flex items-end justify-between">
        <Reveal>
          <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-primary md:text-6xl">
            New In
          </h2>
        </Reveal>
        <Link
          to="/shop"
          className="label-mono inline-flex items-center gap-2 text-accent-green transition hover:gap-3"
        >
          VIEW ALL <ArrowIcon width="16" height="16" />
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {items.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  )
}

function EditorialFeature() {
  return (
    <section className="relative h-[80vh] min-h-[520px] w-full overflow-hidden border-t border-border-subtle">
      <div className="grain-soft absolute inset-0">
        <img
          src={EDITORIAL_IMG}
          alt="Archive63 editorial"
          loading="lazy"
          className="h-full w-full object-cover"
          onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />
      <Reveal className="absolute inset-x-6 bottom-10 md:inset-x-10 md:bottom-16">
        <h2 className="font-serif text-5xl italic text-primary md:text-7xl">
          Not just clothes.
        </h2>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          ARCHIVE63 IS A POINT OF VIEW.
        </p>
        <Link
          to="/about"
          className="mt-6 inline-block border border-primary px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-primary transition hover:bg-primary hover:text-void"
        >
          EXPLORE THE ARCHIVE
        </Link>
      </Reveal>
    </section>
  )
}

function CataloguePreview() {
  const items = products.slice(0, 8)
  return (
    <section className="border-t border-border-subtle px-6 py-16 md:px-10 md:py-20">
      <div className="flex items-end justify-between">
        <Reveal>
          <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-primary md:text-6xl">
            The Archive
          </h2>
        </Reveal>
        <span className="label-mono text-muted">{products.length} PIECES</span>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {items.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <Link
          to="/shop"
          className="border border-border-subtle px-10 py-4 font-mono text-xs font-bold uppercase tracking-widest text-primary transition hover:border-accent-green hover:text-accent-green"
        >
          LOAD THE FULL ARCHIVE
        </Link>
      </div>
    </section>
  )
}

function LookbookTease() {
  return (
    <section className="border-t border-border-subtle px-6 py-16 md:px-10 md:py-20">
      <Reveal>
        <SectionLabel>EDITORIAL</SectionLabel>
      </Reveal>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <LookTile src={LOOK_IMGS[0]} className="md:row-span-2 aspect-[3/4] md:aspect-auto" />
        <LookTile src={LOOK_IMGS[1]} className="aspect-[4/3]" />
        <LookTile src={LOOK_IMGS[2]} className="aspect-[4/3]" />
      </div>
      <div className="mt-10 flex justify-center">
        <Link
          to="/lookbook"
          className="font-display text-2xl font-bold uppercase tracking-tight text-primary underline-offset-8 transition hover:text-accent-green hover:underline md:text-4xl"
        >
          The Archive63 Lookbook →
        </Link>
      </div>
    </section>
  )
}

function LookTile({ src, className = '' }) {
  return (
    <Link
      to="/lookbook"
      className={`group relative overflow-hidden border border-border-subtle ${className}`}
    >
      <img
        src={src}
        alt="Lookbook"
        loading="lazy"
        className="h-full w-full object-cover brightness-90 transition duration-700 group-hover:scale-105 group-hover:brightness-110"
        onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
      />
      <div className="absolute inset-0 grid place-items-center bg-void/30 opacity-0 transition group-hover:opacity-100">
        <span className="label-mono text-primary">VIEW LOOKBOOK</span>
      </div>
    </Link>
  )
}

function Newsletter() {
  const onSubmit = (e) => {
    e.preventDefault()
    const email = new FormData(e.currentTarget).get('email')
    console.log('[ARCHIVE63] newsletter subscribe:', email)
    e.currentTarget.reset()
  }
  return (
    <section className="border-t-2 border-accent-green bg-surface px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <SectionLabel>STAY IN THE LOOP</SectionLabel>
        <h2 className="mt-5 font-display text-3xl font-bold uppercase tracking-tight text-primary md:text-5xl">
          First access to drops, archive finds and editorial.
        </h2>
        <form
          onSubmit={onSubmit}
          className="mx-auto mt-8 flex max-w-md border border-border-subtle focus-within:border-accent-green"
        >
          <input
            name="email"
            type="email"
            required
            placeholder="YOUR EMAIL"
            className="w-full bg-transparent px-4 py-4 font-mono text-xs uppercase tracking-wider text-primary placeholder:text-dim focus:outline-none"
          />
          <button
            type="submit"
            className="bg-accent-green px-6 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary"
          >
            SUBSCRIBE
          </button>
        </form>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedDrops />
      <NewArrivals />
      <EditorialFeature />
      <CataloguePreview />
      <LookbookTease />
      <Newsletter />
    </>
  )
}
