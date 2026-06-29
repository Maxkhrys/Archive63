import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <p className="font-display text-[clamp(5rem,20vw,12rem)] font-bold uppercase leading-none tracking-tight text-accent-green">
          404
        </p>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-muted">
          THIS PIECE HAS LEFT THE ARCHIVE
        </p>
        <Link
          to="/"
          className="mt-8 inline-block border border-accent-green px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-accent-green transition hover:bg-accent-green hover:text-void"
        >
          BACK TO HOME
        </Link>
      </div>
    </div>
  )
}
