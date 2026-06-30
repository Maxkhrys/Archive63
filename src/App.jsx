import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import MarqueeBanner from './components/MarqueeBanner.jsx'
import CartDrawer from './components/CartDrawer.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Shop = lazy(() => import('./pages/Shop.jsx'))
const Product = lazy(() => import('./pages/Product.jsx'))
const Checkout = lazy(() => import('./pages/Checkout.jsx'))
const Drops = lazy(() => import('./pages/Drops.jsx'))
const Lookbook = lazy(() => import('./pages/Lookbook.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const Admin = lazy(() => import('./pages/admin/Admin.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function PageFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <span className="label-mono animate-pulse text-muted">LOADING ARCHIVE…</span>
    </div>
  )
}

function PageShell({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  )
}

export default function App() {
  const location = useLocation()

  // Admin runs on its own full-screen layout, outside the storefront chrome.
  if (location.pathname.startsWith('/admin')) {
    return (
      <Suspense fallback={<PageFallback />}>
        <Admin />
      </Suspense>
    )
  }

  return (
    <div className="grain-overlay flex min-h-screen flex-col bg-void">
      <MarqueeBanner />
      <Nav />
      <CartDrawer />

      <ScrollToTop />

      <div className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageShell><Home /></PageShell>} />
              <Route path="/shop" element={<PageShell><Shop /></PageShell>} />
              <Route path="/product/:id" element={<PageShell><Product /></PageShell>} />
              <Route path="/checkout" element={<PageShell><Checkout /></PageShell>} />
              <Route path="/drops" element={<PageShell><Drops /></PageShell>} />
              <Route path="/lookbook" element={<PageShell><Lookbook /></PageShell>} />
              <Route path="/about" element={<PageShell><About /></PageShell>} />
              <Route path="/contact" element={<PageShell><Contact /></PageShell>} />
              <Route path="*" element={<PageShell><NotFound /></PageShell>} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </div>

      <Footer />
    </div>
  )
}
