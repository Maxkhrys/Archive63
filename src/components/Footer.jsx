import { Link } from 'react-router-dom'
import { ArrowIcon, InstagramIcon, TikTokIcon } from './Icons.jsx'

const SHOP = [
  { to: '/shop', label: 'All Pieces' },
  { to: '/shop', label: 'Outerwear' },
  { to: '/shop', label: 'Tops' },
  { to: '/shop', label: 'Bottoms' },
  { to: '/shop', label: 'Accessories' },
]

const INFO = [
  { to: '/about', label: 'About' },
  { to: '/lookbook', label: 'Lookbook' },
  { to: '/drops', label: 'Drops' },
  { to: '/contact', label: 'Contact' },
  { to: '/contact', label: 'Sell To Us' },
]

export default function Footer() {
  const onSubscribe = (e) => {
    e.preventDefault()
    const email = new FormData(e.currentTarget).get('email')
    // Front-end only
    console.log('[ARCHIVE63] footer subscribe:', email)
    e.currentTarget.reset()
  }

  return (
    <footer className="border-t border-border-subtle bg-void">
      <div className="mx-auto grid max-w-edge grid-cols-1 gap-12 px-6 py-16 md:grid-cols-4 md:px-8">
        {/* Brand */}
        <div className="md:pr-8">
          <img src="/archive63.svg" alt="ARCHIVE63" width="160" className="w-[160px]" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Streetwear, footwear, accessories &amp; curated vintage. Buy · Sell ·
            Trade · Consignment. Kilcoole, Co. Wicklow.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-dim">
            A63 Y4T8 · OPEN 7 DAYS 12–8PM
          </p>
        </div>

        {/* Shop */}
        <div>
          <h4 className="label-mono text-accent-green">SHOP</h4>
          <ul className="mt-5 space-y-3">
            {SHOP.map((l, i) => (
              <li key={i}>
                <Link
                  to={l.to}
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h4 className="label-mono text-accent-green">INFO</h4>
          <ul className="mt-5 space-y-3">
            {INFO.map((l, i) => (
              <li key={i}>
                <Link
                  to={l.to}
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter + social */}
        <div>
          <h4 className="label-mono text-accent-green">STAY IN THE LOOP</h4>
          <form onSubmit={onSubscribe} className="mt-5">
            <div className="flex border border-border-subtle focus-within:border-accent-green">
              <input
                name="email"
                type="email"
                required
                placeholder="EMAIL"
                className="w-full bg-transparent px-3 py-3 font-mono text-xs uppercase tracking-wider text-primary placeholder:text-dim focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex items-center justify-center bg-accent-green px-4 text-void transition hover:bg-accent-green-muted"
              >
                <ArrowIcon />
              </button>
            </div>
          </form>
          <div className="mt-6 flex items-center gap-4 text-muted">
            <a
              href="https://instagram.com/archive63__"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram @archive63__"
              className="transition hover:text-accent-green"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="transition hover:text-accent-green"
            >
              <TikTokIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border-subtle">
        <div className="mx-auto flex max-w-edge flex-col gap-2 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="label-mono text-muted">
            © 2026 ARCHIVE63 · KILCOOLE, CO. WICKLOW, IRELAND
          </p>
          <p className="label-mono text-dim">ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </footer>
  )
}
