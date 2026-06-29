/**
 * Brand logo. The source artwork (public/archive63.jpeg) is a square with the
 * hand-drawn wordmark centred in a black field. We crop to the wordmark band
 * via an overflow-hidden box + object-cover so it sits cleanly in a horizontal
 * bar — the surrounding black blends seamlessly into the dark UI.
 *
 * Size is controlled entirely by `className` (set both width and height, e.g.
 * "h-11 w-[150px]"). `scale` slightly zooms the wordmark to fill the band.
 */
export default function Logo({ className = 'h-11 w-[150px]', scale = 1.15 }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <img
        src="/archive63.jpeg"
        alt="ARCHIVE63"
        className="h-full w-full object-cover object-center"
        style={{ transform: `scale(${scale})` }}
      />
    </span>
  )
}
