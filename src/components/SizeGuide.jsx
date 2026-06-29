import { useState } from 'react'
import { Link } from 'react-router-dom'

const TABLE = {
  cm: [
    { size: 'XS', chest: '86–91', waist: '71–76', hip: '86–91' },
    { size: 'S', chest: '91–97', waist: '76–81', hip: '91–97' },
    { size: 'M', chest: '97–102', waist: '81–86', hip: '97–102' },
    { size: 'L', chest: '102–107', waist: '86–94', hip: '102–107' },
    { size: 'XL', chest: '107–114', waist: '94–102', hip: '107–114' },
  ],
  in: [
    { size: 'XS', chest: '34–36', waist: '28–30', hip: '34–36' },
    { size: 'S', chest: '36–38', waist: '30–32', hip: '36–38' },
    { size: 'M', chest: '38–40', waist: '32–34', hip: '38–40' },
    { size: 'L', chest: '40–42', waist: '34–37', hip: '40–42' },
    { size: 'XL', chest: '42–45', waist: '37–40', hip: '42–45' },
  ],
}

export default function SizeGuide({ fitNote }) {
  const [unit, setUnit] = useState('cm')
  const rows = TABLE[unit]

  return (
    <div>
      {fitNote && (
        <p className="mb-4 font-body text-sm italic text-muted">{fitNote}</p>
      )}

      <div className="mb-3 flex items-center gap-1">
        {['cm', 'in'].map((u) => (
          <button
            key={u}
            onClick={() => setUnit(u)}
            className={`px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest transition ${
              unit === u
                ? 'bg-accent-green text-void'
                : 'border border-border-subtle text-muted hover:text-primary'
            }`}
          >
            {u}
          </button>
        ))}
      </div>

      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border-subtle">
            {['SIZE', 'CHEST', 'WAIST', 'HIP'].map((h) => (
              <th
                key={h}
                className="py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-accent-green"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.size} className="border-b border-border-subtle/60">
              <td className="py-2 font-mono text-xs text-primary">{r.size}</td>
              <td className="py-2 font-mono text-xs text-muted">{r.chest}</td>
              <td className="py-2 font-mono text-xs text-muted">{r.waist}</td>
              <td className="py-2 font-mono text-xs text-muted">{r.hip}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Link
        to="/contact"
        className="mt-4 inline-block font-mono text-[11px] uppercase tracking-wider text-accent-green underline-offset-4 hover:underline"
      >
        Still unsure? Contact us →
      </Link>
    </div>
  )
}
