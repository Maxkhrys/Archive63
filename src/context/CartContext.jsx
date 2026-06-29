import { createContext, useCallback, useEffect, useMemo, useReducer, useState } from 'react'

export const CartContext = createContext(null)

const STORAGE_KEY = 'archive63_cart'

function lineId(id, size) {
  return `${id}__${size || 'OS'}`
}

function init() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { product, size, quantity } = action
      const key = lineId(product.id, size)
      const existing = state.find((i) => i.key === key)
      if (existing) {
        return state.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        )
      }
      return [
        ...state,
        {
          key,
          id: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          image: product.image,
          size: size || 'OS',
          quantity,
        },
      ]
    }
    case 'REMOVE':
      return state.filter((i) => i.key !== lineId(action.id, action.size))
    case 'UPDATE_QTY':
      return state
        .map((i) =>
          i.key === lineId(action.id, action.size)
            ? { ...i, quantity: Math.max(1, action.quantity) }
            : i
        )
        .filter((i) => i.quantity > 0)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, init)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* ignore quota / private-mode errors */
    }
  }, [items])

  const addItem = useCallback((product, size, quantity = 1) => {
    dispatch({ type: 'ADD', product, size, quantity })
    setIsOpen(true)
  }, [])

  const removeItem = useCallback((id, size) => {
    dispatch({ type: 'REMOVE', id, size })
  }, [])

  const updateQuantity = useCallback((id, size, quantity) => {
    dispatch({ type: 'UPDATE_QTY', id, size, quantity })
  }, [])

  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const cartCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  )
  const cartSubtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  )
  const cartTotal = useMemo(
    () =>
      new Intl.NumberFormat('en-IE', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 0,
      }).format(cartSubtotal),
    [cartSubtotal]
  )

  const value = useMemo(
    () => ({
      items,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
      cartCount,
      cartSubtotal,
      cartTotal,
    }),
    [
      items,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
      cartCount,
      cartSubtotal,
      cartTotal,
    ]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
