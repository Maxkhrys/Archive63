import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import seedProducts from '../data/products.json'
import { listProducts, listDrops } from '../lib/store.js'

const StoreContext = createContext(null)

// Instant first paint from the bundled data; replaced once the store responds.
const initialProducts = seedProducts.map((p) => ({
  ...p,
  id: String(p.id),
  hoverImage: p.hoverImage || p.image,
}))

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(initialProducts)
  const [drops, setDrops] = useState([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    try {
      const [p, d] = await Promise.all([listProducts(), listDrops()])
      setProducts(p)
      setDrops(d)
    } catch (err) {
      // Keep the seeded data on error so the storefront never goes blank.
      console.error('[ARCHIVE63] store load failed:', err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const value = useMemo(
    () => ({ products, drops, loading, refresh }),
    [products, drops, loading, refresh]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within a StoreProvider')
  return ctx
}
