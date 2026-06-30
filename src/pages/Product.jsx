import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useStore } from '../context/StoreContext.jsx'
import ImageGallery from '../components/ImageGallery.jsx'
import Accordion from '../components/Accordion.jsx'
import SizeGuide from '../components/SizeGuide.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { MinusIcon, PlusIcon, HeartIcon, CheckIcon } from '../components/Icons.jsx'
import { useCart } from '../hooks/useCart.js'
import { useWishlist } from '../hooks/useWishlist.js'
import { formatPrice } from '../lib/format.js'

const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL']

export default function Product() {
  const { id } = useParams()
  const { products } = useStore()
  const product = products.find((p) => p.id === id)

  const { addItem } = useCart()
  const { isWishlisted, toggle } = useWishlist()
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)

  const isAccessory = useMemo(
    () => product && Object.values(product.sizes || {}).every((v) => v === false),
    [product]
  )

  if (!product) {
    return (
      <div className="grid min-h-[60vh] place-items-center px-6 text-center">
        <div>
          <p className="font-display text-4xl font-bold uppercase text-primary">
            Piece not found
          </p>
          <Link
            to="/shop"
            className="label-mono mt-4 inline-block text-accent-green"
          >
            ← BACK TO THE ARCHIVE
          </Link>
        </div>
      </div>
    )
  }

  const isVintage = product.condition !== 'New'
  const needsSize = !isAccessory
  const wished = isWishlisted(product.id)
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const galleryImages = [
    product.image,
    product.hoverImage,
    product.image,
    product.hoverImage,
  ]

  const handleAdd = () => {
    if (product.isSoldOut) return
    if (needsSize && !size) {
      setSizeError(true)
      return
    }
    addItem(product, size || 'OS', qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="px-6 py-10 md:px-10 md:py-14">
      {/* Breadcrumb */}
      <nav className="mb-8 font-mono text-[10px] uppercase tracking-widest text-dim">
        <Link to="/shop" className="hover:text-accent-green">
          ARCHIVE
        </Link>{' '}
        / <span className="text-muted">{product.category}</span> /{' '}
        <span className="text-primary">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-[60%_40%] md:gap-14">
        {/* Images */}
        <ImageGallery images={galleryImages} alt={product.name} />

        {/* Details */}
        <div className="md:max-w-md">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent-green">
            {product.brand}
          </p>
          <h1 className="mt-3 break-words font-display text-[clamp(1.75rem,5vw,3rem)] font-bold uppercase leading-[0.95] tracking-tight text-primary">
            {product.name}
          </h1>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted">
            {product.productCode}
          </p>

          {isVintage && (
            <span className="mt-4 inline-block border border-accent-green px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent-green">
              {product.condition}
            </span>
          )}

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-mono text-2xl text-primary">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-base text-dim line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="divider my-7" />

          {/* Size selector */}
          {needsSize && (
            <div>
              <div className="flex items-center justify-between">
                <span className="label-mono text-primary">SELECT SIZE</span>
                {sizeError && (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-red-400">
                    Please select a size
                  </span>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {SIZE_ORDER.map((s) => {
                  const available = product.sizes?.[s] === true
                  const selected = size === s
                  return (
                    <button
                      key={s}
                      disabled={!available || product.isSoldOut}
                      onClick={() => {
                        setSize(s)
                        setSizeError(false)
                      }}
                      className={`relative h-11 min-w-[3rem] border px-2 font-mono text-xs uppercase transition ${
                        selected
                          ? 'border-accent-green text-accent-green'
                          : available
                            ? 'border-border-subtle text-primary hover:border-primary'
                            : 'cursor-not-allowed border-border-subtle/50 text-dim line-through'
                      }`}
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
              {product.fitNotes && (
                <p className="mt-3 font-body text-xs italic text-muted">
                  {product.fitNotes}
                </p>
              )}
            </div>
          )}

          {/* Quantity */}
          <div className="mt-6 flex items-center gap-4">
            <span className="label-mono text-primary">QTY</span>
            <div className="flex items-center border border-border-subtle">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="grid h-10 w-10 place-items-center text-muted transition hover:text-primary"
              >
                <MinusIcon />
              </button>
              <span className="w-10 text-center font-mono text-sm text-primary">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="grid h-10 w-10 place-items-center text-muted transition hover:text-primary"
              >
                <PlusIcon />
              </button>
            </div>
          </div>

          {/* Add to bag */}
          <motion.button
            onClick={handleAdd}
            disabled={product.isSoldOut}
            whileTap={product.isSoldOut ? undefined : { scale: 0.98 }}
            className={`mt-6 flex w-full items-center justify-center gap-2 py-4 font-mono text-xs font-bold uppercase tracking-widest transition ${
              product.isSoldOut
                ? 'cursor-not-allowed bg-raised text-dim'
                : added
                  ? 'bg-primary text-void'
                  : 'bg-accent-green text-void hover:bg-primary'
            }`}
          >
            {product.isSoldOut ? (
              'SOLD OUT'
            ) : added ? (
              <>
                ADDED <CheckIcon width="16" height="16" />
              </>
            ) : (
              'ADD TO BAG'
            )}
          </motion.button>

          {/* Wishlist */}
          <button
            onClick={() => toggle(product.id)}
            className={`mt-3 flex w-full items-center justify-center gap-2 border py-3.5 font-mono text-xs font-bold uppercase tracking-widest transition ${
              wished
                ? 'border-accent-green text-accent-green'
                : 'border-border-subtle text-primary hover:border-primary'
            }`}
          >
            <HeartIcon filled={wished} width="16" height="16" />
            {wished ? 'WISHLISTED' : 'ADD TO WISHLIST'}
          </button>

          {/* Accordions */}
          <div className="mt-8">
            <Accordion title="DETAILS & MATERIAL" defaultOpen>
              <p className="mb-2">{product.description}</p>
              <p>
                <span className="text-primary">Material:</span> {product.material}
              </p>
              {product.fitNotes && (
                <p className="mt-1">
                  <span className="text-primary">Fit:</span> {product.fitNotes}
                </p>
              )}
            </Accordion>

            <Accordion title="SIZE GUIDE">
              <SizeGuide fitNote={product.fitNotes} />
            </Accordion>

            {isVintage && (
              <Accordion title="CONDITION NOTES">
                <p>
                  Graded <span className="text-accent-green">{product.condition}</span>.
                  This is a one-of-one vintage piece — expect honest signs of age
                  consistent with its grade. Every piece is inspected and
                  photographed as-is. Never restocked.
                </p>
              </Accordion>
            )}

            <Accordion title="SHIPPING & RETURNS">
              <p>
                Dispatched from Kilcoole, Co. Wicklow within 1–2 business days. Free shipping on
                orders over €150. 14-day returns on new pieces; vintage and archive
                pieces are final sale.
              </p>
            </Accordion>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-border-subtle pt-12">
          <h2 className="mb-8 font-display text-3xl font-bold uppercase tracking-tight text-primary md:text-4xl">
            You Might Also Want
          </h2>
          <div className="snap-x-mandatory hide-scrollbar flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible">
            {related.map((p, i) => (
              <div key={p.id} className="w-[70%] shrink-0 md:w-auto">
                <ProductCard product={p} index={i} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
