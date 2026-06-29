import { useEffect, useState } from 'react'

function diff(target) {
  const total = Math.max(0, target - Date.now())
  return {
    total,
    days: Math.floor(total / 86400000),
    hours: Math.floor((total / 3600000) % 24),
    minutes: Math.floor((total / 60000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  }
}

const pad = (n) => String(n).padStart(2, '0')

export default function CountdownTimer({ targetDate }) {
  const target = new Date(targetDate).getTime()
  const [time, setTime] = useState(() => diff(target))

  useEffect(() => {
    const id = setInterval(() => setTime(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const units = [
    { label: 'DAYS', value: pad(time.days) },
    { label: 'HRS', value: pad(time.hours) },
    { label: 'MIN', value: pad(time.minutes) },
    { label: 'SEC', value: pad(time.seconds) },
  ]

  if (time.total <= 0) {
    return (
      <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-accent-green">
        <span className="h-2 w-2 animate-pulse-dot rounded-full bg-accent-green" />
        LIVE NOW
      </span>
    )
  }

  return (
    <div className="flex items-center gap-3">
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-3">
          <div className="text-center">
            <div className="font-mono text-2xl font-bold tabular-nums text-accent-green md:text-3xl">
              {u.value}
            </div>
            <div className="mt-1 font-mono text-[9px] tracking-widest text-muted">
              {u.label}
            </div>
          </div>
          {i < units.length - 1 && (
            <span className="-mt-3 font-mono text-xl text-dim">:</span>
          )}
        </div>
      ))}
    </div>
  )
}
