import { useState } from 'react'

/**
 * Image with a graceful dark fallback. If the remote source fails to load
 * (e.g. a stale Unsplash URL), we drop to a textured surface panel so the
 * grid never collapses or shows a broken-image glyph.
 */
export default function SmartImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  ...rest
}) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-raised ${className}`}>
      {!loaded && !failed && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-raised to-surface" />
      )}
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center bg-raised grain-soft">
          <span className="label-mono text-dim">ARCHIVE63</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
          {...rest}
        />
      )}
    </div>
  )
}
