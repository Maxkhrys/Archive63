const PHRASE = [
  'NEW DROP AVAILABLE NOW',
  'ARCHIVE63',
  'KILCOOLE, CO. WICKLOW',
  'OPEN 7 DAYS · 12–8PM',
  'FREE SHIPPING OVER €150',
]

function Track() {
  return (
    <div className="marquee-track">
      {Array.from({ length: 2 }).map((_, dup) => (
        <div key={dup} className="flex shrink-0" aria-hidden={dup === 1}>
          {Array.from({ length: 4 }).map((_, rep) =>
            PHRASE.map((p) => (
              <span
                key={`${dup}-${rep}-${p}`}
                className="flex items-center whitespace-nowrap font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-void md:text-[11px]"
              >
                {p}
                <span className="px-4 opacity-60">·</span>
              </span>
            ))
          )}
        </div>
      ))}
    </div>
  )
}

export default function MarqueeBanner() {
  return (
    <div className="relative z-50 overflow-hidden bg-accent-green py-2">
      <Track />
    </div>
  )
}
