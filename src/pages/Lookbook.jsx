import { motion } from 'framer-motion'
import Reveal from '../components/Reveal.jsx'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

const HERO =
  'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1600&q=80'

const CHAPTERS = [
  {
    no: '01 / 03',
    title: 'THE COLD ARCHIVE',
    image:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1400&q=80',
    aspect: 'aspect-[16/9]',
    caption:
      'Wool that remembers the weather. Pieces built for the long Irish winter and the longer life after it.',
  },
  {
    no: '02 / 03',
    title: 'WORN IN, NEVER OUT',
    image:
      'https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1000&q=80',
    aspect: 'aspect-[3/4]',
    caption:
      'Denim, leather and the honest fade of time. We collect the pieces that earned their patina.',
  },
  {
    no: '03 / 03',
    title: 'A POINT OF VIEW',
    image:
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1400&q=80',
    aspect: 'aspect-[16/9]',
    caption:
      'Designer and vintage, edited into one voice. This is the archive as we see it.',
  },
]

const GRID = [
  'photo-1441986300917-64674bd600d8',
  'photo-1445205170230-053b83016050',
  'photo-1567401893414-76b7b1e5a7a5',
  'photo-1558769132-cb1aea458c5e',
  'photo-1489987707025-afc232f7ea0f',
  'photo-1490481651871-ab68de25d43d',
  'photo-1543076447-215ad9ba6923',
  'photo-1604176354204-9268737828e4',
  'photo-1576995853123-5a10305d93c0',
].map((id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`)

export default function Lookbook() {
  const reduce = useReducedMotion()
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[80vh] min-h-[480px] overflow-hidden border-b border-border-subtle">
        <div className="grain-soft absolute inset-0">
          <img
            src={HERO}
            alt="Archive63 lookbook"
            className="h-full w-full object-cover"
            onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-void/40" />
        <div className="absolute inset-x-6 bottom-10 md:inset-x-10 md:bottom-16">
          <motion.h1
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-[clamp(2.5rem,9vw,8rem)] font-bold uppercase leading-[0.85] tracking-tight text-primary"
          >
            The Archive63
            <br />
            Lookbook
          </motion.h1>
        </div>
      </section>

      {/* Chapters */}
      {CHAPTERS.map((c, i) => (
        <section
          key={c.no}
          className="border-b border-border-subtle px-6 py-16 md:px-10 md:py-24"
        >
          <Reveal>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-accent-green">
              {c.no}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-primary md:text-7xl">
              {c.title}
            </h2>
          </Reveal>
          <Reveal
            delay={0.1}
            className={`mt-8 ${c.aspect} ${i % 2 === 1 ? 'md:max-w-2xl' : ''} grain-soft overflow-hidden border border-border-subtle`}
          >
            <img
              src={c.image}
              alt={c.title}
              loading="lazy"
              className="h-full w-full object-cover"
              onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
            />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-muted md:text-2xl">
              {c.caption}
            </p>
          </Reveal>
        </section>
      ))}

      {/* Masonry grid */}
      <section className="px-6 py-16 md:px-10 md:py-24">
        <Reveal>
          <h2 className="mb-10 font-display text-3xl font-bold uppercase tracking-tight text-primary md:text-5xl">
            The Full Frame
          </h2>
        </Reveal>
        <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {GRID.map((src, i) => (
            <motion.div
              key={i}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
              className="grain-soft overflow-hidden border border-border-subtle"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="w-full object-cover"
                onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
