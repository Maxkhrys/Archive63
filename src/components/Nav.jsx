import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../hooks/useCart.js'
import { useWishlist } from '../hooks/useWishlist.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import {
  BagIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
} from './Icons.jsx'
import SearchOverlay from './SearchOverlay.jsx'

const LINKS = [
  { to: '/shop', label: 'SHOP' },
  { to: '/drops', label: 'DROPS' },
  { to: '/lookbook', label: 'LOOKBOOK' },
  { to: '/about', label: 'ABOUT' },
]

function CountBadge({ count, bump }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key={count}
          initial={bump ? { scale: 0.4 } : false}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent-green px-1 font-mono text-[10px] font-bold leading-none text-void"
        >
          {count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

function DesktopLink({ to, label }) {
  return (
    <NavLink to={to} className="group relative px-1 py-1">
      {({ isActive }) => (
        <>
          <span
            className={`label-mono transition-colors ${
              isActive ? 'text-primary' : 'text-muted group-hover:text-primary'
            }`}
          >
            {label}
          </span>
          <span
            className={`absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent-green transition-all duration-200 ${
              isActive
                ? 'scale-100 opacity-100'
                : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100'
            }`}
          />
        </>
      )}
    </NavLink>
  )
}

export default function Nav() {
  const { cartCount, openCart } = useCart()
  const { wishlistCount } = useWishlist()
  const reduce = useReducedMotion()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  // Lock scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Close the mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header className="sticky top-0 z-[100] border-b border-border-subtle bg-void">
        <nav className="mx-auto flex h-16 max-w-edge items-center justify-between px-5 md:h-20 md:px-8">
          {/* Mobile: cart left */}
          <button
            onClick={openCart}
            aria-label="Open bag"
            className="relative text-primary md:hidden"
          >
            <BagIcon />
            <CountBadge count={cartCount} bump />
          </button>

          {/* Logo */}
          <Link
            to="/"
            aria-label="ARCHIVE63 home"
            className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
          >
            <img
              src="/archive63.svg"
              alt="ARCHIVE63"
              width="140"
              className="w-[120px] md:w-[140px]"
            />
          </Link>

          {/* Desktop centre links */}
          <div className="hidden items-center gap-9 md:flex">
            {LINKS.map((l) => (
              <DesktopLink key={l.to} {...l} />
            ))}
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-5">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="hidden text-primary transition hover:text-accent-green md:block"
            >
              <SearchIcon />
            </button>
            <Link
              to="/shop"
              aria-label="Wishlist"
              className="relative hidden text-primary transition hover:text-accent-green md:block"
            >
              <HeartIcon />
              <CountBadge count={wishlistCount} />
            </Link>
            <button
              onClick={openCart}
              aria-label="Open bag"
              className="relative hidden text-primary transition hover:text-accent-green md:block"
            >
              <BagIcon />
              <CountBadge count={cartCount} bump />
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="text-primary md:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[110] flex flex-col bg-void md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex h-16 items-center justify-between border-b border-border-subtle px-5">
              <img src="/archive63.svg" alt="ARCHIVE63" width="120" className="w-[120px]" />
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="text-primary"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-2 px-6">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, duration: 0.3 }}
                >
                  <NavLink
                    to={l.to}
                    className="group flex items-center gap-4 py-2"
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`h-7 w-1 origin-left bg-accent-green transition-transform duration-300 ${
                            isActive ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
                          }`}
                        />
                        <span className="font-display text-5xl font-bold uppercase tracking-tight text-primary">
                          {l.label}
                        </span>
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-border-subtle px-6 py-5">
              <button
                onClick={() => {
                  setMenuOpen(false)
                  setSearchOpen(true)
                }}
                className="label-mono flex items-center gap-2 text-muted"
              >
                <SearchIcon width="16" height="16" /> SEARCH
              </button>
              <span className="label-mono text-dim">KILCOOLE, WICKLOW</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
