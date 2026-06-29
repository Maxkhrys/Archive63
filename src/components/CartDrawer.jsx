import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../hooks/useCart.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { formatPrice } from '../lib/format.js'
import { ArrowIcon, CloseIcon, MinusIcon, PlusIcon } from './Icons.jsx'

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    cartCount,
    cartTotal,
  } = useCart()
  const reduce = useReducedMotion()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[130]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            onClick={closeCart}
            className="absolute inset-0 bg-void/60 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: '100%' }}
            transition={
              reduce
                ? { duration: 0.2 }
                : { type: 'spring', stiffness: 320, damping: 34 }
            }
            className="absolute right-0 top-0 flex h-full w-full flex-col border-l border-border-subtle bg-surface sm:w-[400px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-5">
              <h2 className="label-mono text-primary">YOUR BAG ({cartCount})</h2>
              <button
                onClick={closeCart}
                aria-label="Close bag"
                className="text-muted transition hover:text-primary"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="font-display text-2xl text-primary">
                  YOUR BAG IS EMPTY
                </p>
                <Link
                  to="/shop"
                  onClick={closeCart}
                  className="label-mono inline-flex items-center gap-2 text-accent-green"
                >
                  EXPLORE THE ARCHIVE <ArrowIcon width="16" height="16" />
                </Link>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-5 py-4">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.key}
                      layout={!reduce}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex gap-4 border-b border-border-subtle py-4"
                    >
                      <div className="h-[80px] w-[60px] shrink-0 overflow-hidden bg-raised">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                          onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <div>
                            <p className="label-mono text-muted">{item.brand}</p>
                            <p className="font-display text-sm text-primary">
                              {item.name}
                            </p>
                            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-dim">
                              SIZE {item.size}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.id, item.size)}
                            aria-label="Remove item"
                            className="h-fit text-muted transition hover:text-primary"
                          >
                            <CloseIcon width="16" height="16" />
                          </button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center border border-border-subtle">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.size, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="grid h-7 w-7 place-items-center text-muted transition hover:text-primary"
                            >
                              <MinusIcon width="14" height="14" />
                            </button>
                            <span className="w-7 text-center font-mono text-xs text-primary">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.size, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="grid h-7 w-7 place-items-center text-muted transition hover:text-primary"
                            >
                              <PlusIcon width="14" height="14" />
                            </button>
                          </div>
                          <span className="font-mono text-sm text-primary">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border-subtle px-5 py-5">
                <div className="flex items-center justify-between pb-4">
                  <span className="label-mono text-muted">SUBTOTAL</span>
                  <span className="font-mono text-base text-primary">{cartTotal}</span>
                </div>
                <div className="group relative">
                  <button
                    disabled
                    className="w-full cursor-not-allowed bg-accent-green/40 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-void"
                  >
                    CHECKOUT
                  </button>
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap border border-border-subtle bg-raised px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted opacity-0 transition group-hover:opacity-100">
                    Coming soon
                  </span>
                </div>
                <button
                  onClick={closeCart}
                  className="mt-3 w-full border border-border-subtle py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary transition hover:border-accent-green hover:text-accent-green"
                >
                  CONTINUE SHOPPING
                </button>
                <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-wider text-dim">
                  FREE SHIPPING OVER €150
                </p>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
