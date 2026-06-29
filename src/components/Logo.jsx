/**
 * Brand logo. Uses the pre-cropped wordmark (public/archive63-wordmark.png),
 * trimmed from the square source so there's no stray black padding to clip.
 * Size it by height via `className` (e.g. "h-9"); width is automatic and the
 * full wordmark always fits.
 */
export default function Logo({ className = 'h-9' }) {
  return (
    <img
      src="/archive63-wordmark.png"
      alt="ARCHIVE63"
      className={`w-auto object-contain ${className}`}
    />
  )
}
