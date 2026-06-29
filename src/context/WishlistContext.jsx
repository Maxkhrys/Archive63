import { createContext, useCallback, useEffect, useMemo, useState } from 'react'

export const WishlistContext = createContext(null)

const STORAGE_KEY = 'archive63_wishlist'

function init() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(init)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      /* ignore */
    }
  }, [ids])

  const toggle = useCallback((id) => {
    setIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }, [])

  const isWishlisted = useCallback((id) => ids.includes(id), [ids])

  const value = useMemo(
    () => ({ ids, toggle, isWishlisted, wishlistCount: ids.length }),
    [ids, toggle, isWishlisted]
  )

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}
