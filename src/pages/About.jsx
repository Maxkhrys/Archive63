import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'

const PORTRAIT =
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80'

const VALUES = [
  {
    title: 'CURATION',
    body: 'Every piece is chosen by hand. Designer or vintage, it earns its place in the archive or it never makes the rail.',
  },
  {
    title: 'SUSTAINABILITY',
    body: 'Vintage is the original circular economy. We extend the life of great clothing instead of adding to the pile.',
  },
  {
    title: 'COMMUNITY',
    body: 'Built in Kilcoole, Co. Wicklow, for people who care what they wear. We buy, sell and trade with our own.',
  },
]

export default function About() {
  return (
    <div className="px-6 py-14 md:px-10 md:py-16">
      {/* Hero */}
      <section className="border-b border-border-subtle pb-12">
        <h1 className="font-display text-[clamp(2.5rem,10vw,8rem)] font-bold uppercase leading-[0.85] tracking-tight text-primary">
          About
          <br />
          The Archive
        </h1>
      </section>

      {/* Story + image */}
      <section className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 md:gap-16">
        <Reveal className="order-2 space-y-6 md:order-1">
          <span className="label-mono text-accent-green">EST. KILCOOLE, WICKLOW</span>
          <p className="text-lg leading-relaxed text-primary">
            Archive63 began with a simple obsession: the clothes worth keeping.
            Not the disposable, not the trend-of-the-week — the pieces that hold
            a point of view long after the season has passed.
          </p>
          <p className="leading-relaxed text-muted">
            We sit at the intersection of designer and vintage. One rail might
            hold a deconstructed Margiela overcoat; the next, a Levi's trucker
            broken in over decades. To us they belong together — both are
            documents of how people chose to dress, and both deserve a second,
            third, fourth life.
          </p>
          <p className="leading-relaxed text-muted">
            Based in Kilcoole, Co. Wicklow, we curate, photograph and ship every
            piece ourselves. The own-label sits beside the archive finds because
            the standard is the same: built to last, made to mean something.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-accent-green px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary"
          >
            SHOP THE ARCHIVE
          </Link>
        </Reveal>

        <Reveal
          delay={0.1}
          className="order-1 grain-soft aspect-[4/5] overflow-hidden border border-border-subtle md:order-2"
        >
          <img
            src={PORTRAIT}
            alt="Archive63"
            loading="lazy"
            className="h-full w-full object-cover"
            onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
          />
        </Reveal>
      </section>

      {/* Pull quote */}
      <section className="border-y border-border-subtle py-20 text-center">
        <Reveal>
          <p className="mx-auto max-w-4xl font-serif text-3xl italic leading-tight text-primary md:text-5xl">
            "Clothes are documents. We archive the ones worth keeping."
          </p>
        </Reveal>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal
              key={v.title}
              delay={i * 0.08}
              className="border-t-2 border-accent-green bg-surface p-8"
            >
              <h3 className="font-mono text-sm font-bold uppercase tracking-widest text-accent-green">
                {v.title}
              </h3>
              <p className="mt-4 leading-relaxed text-muted">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
