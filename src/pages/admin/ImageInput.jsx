import { useRef, useState } from 'react'
import { uploadImage } from '../../lib/store.js'

/**
 * Image field: paste a URL or upload a file. On upload the file is sent to
 * storage (Supabase) or turned into a data URL (local fallback) and the
 * resulting link becomes the value.
 */
export default function ImageInput({ label, value, onChange }) {
  const fileRef = useRef(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setErr('')
    try {
      const url = await uploadImage(file)
      onChange(url)
    } catch (e2) {
      setErr(e2.message || 'Upload failed')
    } finally {
      setBusy(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <div>
      <label className="label-mono mb-2 block text-muted">{label}</label>
      <div className="flex gap-3">
        <div className="h-20 w-16 shrink-0 overflow-hidden border border-border-subtle bg-raised">
          {value ? (
            <img
              src={value}
              alt=""
              className="h-full w-full object-cover"
              onError={(e) => (e.currentTarget.style.opacity = '0.2')}
            />
          ) : (
            <div className="grid h-full w-full place-items-center font-mono text-[9px] text-dim">
              NONE
            </div>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste image URL…"
            className="w-full border border-border-subtle bg-transparent px-3 py-2 font-mono text-xs text-primary placeholder:text-dim focus:border-accent-green focus:outline-none"
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="border border-border-subtle px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-primary transition hover:border-accent-green hover:text-accent-green disabled:opacity-50"
            >
              {busy ? 'UPLOADING…' : 'UPLOAD FILE'}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="font-mono text-[10px] uppercase tracking-widest text-dim hover:text-primary"
              >
                CLEAR
              </button>
            )}
          </div>
          {err && <p className="font-mono text-[10px] text-red-400">{err}</p>}
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />
    </div>
  )
}
