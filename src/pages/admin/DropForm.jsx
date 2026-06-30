import { useState } from 'react'
import ImageInput from './ImageInput.jsx'

// ISO <-> value for <input type="datetime-local"> (local time, no seconds)
function isoToLocalInput(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (isNaN(d)) return ''
  const off = d.getTimezoneOffset() * 60000
  return new Date(d.getTime() - off).toISOString().slice(0, 16)
}
function localInputToIso(v) {
  if (!v) return ''
  return new Date(v).toISOString()
}

export default function DropForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(() => ({
    name: initial?.name || '',
    blurb: initial?.blurb || '',
    image: initial?.image || '',
    expiresLocal: isoToLocalInput(initial?.expiresAt) || defaultExpiry(),
  }))
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (!f.name.trim()) errs.name = 'Required'
    if (!f.expiresLocal) errs.expiresLocal = 'Pick a date & time'
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSaving(true)
    try {
      await onSave({
        name: f.name.trim(),
        blurb: f.blurb.trim(),
        image: f.image.trim(),
        expiresAt: localInputToIso(f.expiresLocal),
      })
    } finally {
      setSaving(false)
    }
  }

  const expired = f.expiresLocal && new Date(f.expiresLocal).getTime() <= Date.now()

  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <label className="label-mono mb-2 block text-muted">DROP NAME</label>
        <input
          value={f.name}
          onChange={(e) => set('name')(e.target.value)}
          placeholder="FW26 — THE COLD ARCHIVE"
          className={`w-full border bg-transparent px-3 py-2 font-mono text-xs text-primary placeholder:text-dim focus:outline-none ${
            errors.name ? 'border-red-500/70' : 'border-border-subtle focus:border-accent-green'
          }`}
        />
        {errors.name && <p className="mt-1 font-mono text-[10px] text-red-400">{errors.name}</p>}
      </div>

      <div>
        <label className="label-mono mb-2 block text-muted">BLURB (OPT)</label>
        <input
          value={f.blurb}
          onChange={(e) => set('blurb')(e.target.value)}
          placeholder="Outerwear, leather and heavy knit. Limited run."
          className="w-full border border-border-subtle bg-transparent px-3 py-2 font-mono text-xs text-primary placeholder:text-dim focus:border-accent-green focus:outline-none"
        />
      </div>

      <ImageInput label="DROP IMAGE" value={f.image} onChange={set('image')} />

      <div>
        <label className="label-mono mb-2 block text-muted">EXPIRES / TIMER ENDS</label>
        <input
          type="datetime-local"
          value={f.expiresLocal}
          onChange={(e) => set('expiresLocal')(e.target.value)}
          className={`w-full border bg-surface px-3 py-2 font-mono text-xs text-primary [color-scheme:dark] focus:outline-none ${
            errors.expiresLocal ? 'border-red-500/70' : 'border-border-subtle focus:border-accent-green'
          }`}
        />
        <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-dim">
          {expired
            ? 'In the past — this drop will show under PREVIOUS (sold out).'
            : 'Counts down live; auto-moves to PREVIOUS when it hits zero.'}
        </p>
        {errors.expiresLocal && <p className="mt-1 font-mono text-[10px] text-red-400">{errors.expiresLocal}</p>}
      </div>

      <div className="flex gap-3 border-t border-border-subtle pt-5">
        <button
          type="submit"
          disabled={saving}
          className="bg-accent-green px-8 py-3 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary disabled:opacity-50"
        >
          {saving ? 'SAVING…' : initial ? 'SAVE CHANGES' : 'ADD DROP'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="border border-border-subtle px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary transition hover:border-primary"
        >
          CANCEL
        </button>
      </div>
    </form>
  )
}

function defaultExpiry() {
  const d = new Date(Date.now() + 7 * 86400000)
  const off = d.getTimezoneOffset() * 60000
  return new Date(d.getTime() - off).toISOString().slice(0, 16)
}
