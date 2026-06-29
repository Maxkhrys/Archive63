/**
 * Brand logo. The source artwork (public/archive63.jpeg) is a square with the
 * hand-drawn wordmark centred in a black field. We crop to the wordmark band
 * via an overflow-hidden box + object-cover so it sits cleanly in a horizontal
 * bar — the surrounding black blends seamlessly into the dark UI.
 *
 * Size is controlled entirely by `className` (set both width and height, e.g.
 * "h-11 w-[150px]"). object-cover fills the box width with the full-width
 * wordmark and crops the black padding above/below — keep `scale` at 1 so the
 * sides ("A" and "63") are never clipped.
 */
export default function Logo({ className = 'h-11 w-[150px]', scale = 1 }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <img
        src="/archive63.jpeg"
        alt="ARCHIVE63"
        className="h-full w-full object-cover"
        style={{
          // wordmark band is centred at ~48% of the square; align the crop there
          objectPosition: 'center 48%',
          ...(scale === 1 ? {} : { transform: `scale(${scale})` }),
        }}
      />
    </span>
  )
}
