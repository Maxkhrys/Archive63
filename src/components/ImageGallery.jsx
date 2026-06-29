import { useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Product image gallery.
 * Desktop: large main image + thumbnail strip (click to swap).
 * Mobile: horizontal snap-scroll carousel.
 */
export default function ImageGallery({ images, alt }) {
  const list = images.filter(Boolean)
  const [active, setActive] = useState(0)

  const onErr = (e) => {
    e.currentTarget.parentElement.classList.add('grain-soft')
    e.currentTarget.style.visibility = 'hidden'
  }

  return (
    <div>
      {/* Desktop */}
      <div className="hidden md:block">
        <div className="relative aspect-[4/5] overflow-hidden border border-border-subtle bg-raised grain-soft">
          <motion.img
            key={active}
            src={list[active]}
            alt={alt}
            initial={{ opacity: 0.4, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full object-cover"
            onError={onErr}
          />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-3">
          {list.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={`aspect-[4/5] overflow-hidden border bg-raised transition ${
                active === i
                  ? 'border-accent-green'
                  : 'border-border-subtle opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
                onError={onErr}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Mobile carousel */}
      <div className="md:hidden">
        <div className="snap-x-mandatory hide-scrollbar flex gap-3 overflow-x-auto">
          {list.map((src, i) => (
            <div
              key={i}
              className="snap-start aspect-[4/5] w-[85%] shrink-0 overflow-hidden border border-border-subtle bg-raised grain-soft"
            >
              <img
                src={src}
                alt={i === 0 ? alt : ''}
                loading="lazy"
                className="h-full w-full object-cover"
                onError={onErr}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
