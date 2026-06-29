import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../hooks/useCart.js'
import { useWishlist } from '../hooks/useWishlist.js'
import { formatPrice } from '../lib/format.js'
import { HeartIcon } from './Icons.jsx'

function firstAvailableSize(product) {
  const entries = Object.entries(product.sizes || {})
  const avail = entries.find(([, ok]) => ok)
  if (avail) return avail[0]
  return entries.length ? null : 'OS'
}

function Badge({ product }) {
  if (product.isSoldOut)
    return (
      <span className="border border-dim/60 bg-void/70 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-muted">
        SOLD OUT
      </span>
    )
  if (product.isDrop)
    return (
      <span className="bg-accent-green px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-void">
        DROP
      </span>
    )
  if (product.isNew && product.condition === 'New')
    return (
      <span className="bg-accent-green px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-void">
        NEW
      </span>
    )
  return (
    <span className="border border-primary/70 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-primary">
      VINTAGE
    </span>
  )
}

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart()
  const { isWishlisted, toggle } = useWishlist()
  const [hovered, setHovered] = useState(false)
  const wished = isWishlisted(product.id)
  const isVintage = product.condition !== 'New'

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (product.isSoldOut) return
    addItem(product, firstAvailableSize(product), 1)
  }

  const handleWish = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggle(product.id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative"
    >
      {/* Left green accent line */}
      <span className="absolute -left-px top-0 z-20 h-full w-px origin-top scale-y-0 bg-accent-green transition-transform duration-300 group-hover:scale-y-100" />

      <Link
        to={`/product/${product.id}`}
        className="block border border-border-subtle bg-surface"
      >
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-raised">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.visibility = 'hidden'
            }}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
              hovered ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
            } ${product.isSoldOut ? 'grayscale' : ''}`}
          />
          <img
            src={product.hoverImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.visibility = 'hidden'
            }}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
              hovered ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
            } ${product.isSoldOut ? 'grayscale' : ''}`}
          />

          {/* Badge */}
          <div className="absolute left-3 top-3 z-10">
            <Badge product={product} />
          </div>

          {/* Wishlist */}
          <button
            onClick={handleWish}
            aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wished}
            className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-void/50 backdrop-blur-sm transition hover:bg-void/80"
          >
            <motion.span
              key={wished ? 'on' : 'off'}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              className={wished ? 'text-accent-green' : 'text-primary'}
            >
              <HeartIcon filled={wished} width="18" height="18" />
            </motion.span>
          </button>

          {/* Desktop slide-up add to cart */}
          {!product.isSoldOut && (
            <button
              onClick={handleAdd}
              className="absolute inset-x-0 bottom-0 z-10 hidden translate-y-full bg-void/80 py-3 font-mono text-[11px] font-bold uppercase tracking-widest text-primary backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0 md:block"
            >
              + ADD TO CART
            </button>
          )}
        </div>

        {/* Details */}
        <div className="p-4">
          <p className="label-mono text-muted">{product.brand}</p>
          <h3 className="mt-1 font-display text-base font-medium leading-snug text-primary">
            {product.name}
          </h3>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-sm text-primary">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-xs text-dim line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          {isVintage && (
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-accent-green">
              {product.condition}
            </p>
          )}

          {/* Mobile add to cart */}
          {!product.isSoldOut ? (
            <button
              onClick={handleAdd}
              className="mt-3 w-full border border-border-subtle py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-primary transition hover:border-accent-green hover:text-accent-green md:hidden"
            >
              + ADD TO CART
            </button>
          ) : (
            <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-dim md:hidden">
              SOLD OUT
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
