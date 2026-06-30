import { useState } from 'react'
import ImageInput from './ImageInput.jsx'

const CATEGORIES = ['Outerwear', 'Tops', 'Bottoms', 'Accessories']
const CONDITIONS = ['New', 'Vintage — Excellent', 'Vintage — Good']
const SIZES = ['XS', 'S', 'M', 'L', 'XL']

const EMPTY = {
  name: '',
  brand: '',
  price: '',
  originalPrice: '',
  category: 'Outerwear',
  condition: 'New',
  sizes: { XS: true, S: true, M: true, L: true, XL: true },
  description: '',
  image: '',
  hoverImage: '',
  isNew: true,
  isDrop: false,
  isSoldOut: false,
  productCode: '',
  fitNotes: '',
  material: '',
}

function Text({ label, value, onChange, error, placeholder, type = 'text', as = 'input' }) {
  const Tag = as
  return (
    <div>
      <label className="label-mono mb-2 block text-muted">{label}</label>
      <Tag
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={as === 'textarea' ? 3 : undefined}
        className={`w-full border bg-transparent px-3 py-2 font-mono text-xs text-primary placeholder:text-dim focus:outline-none ${
          error ? 'border-red-500/70' : 'border-border-subtle focus:border-accent-green'
        }`}
      />
      {error && <p className="mt-1 font-mono text-[10px] text-red-400">{error}</p>}
    </div>
  )
}

export default function ProductForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(() =>
    initial
      ? {
          ...EMPTY,
          ...initial,
          price: String(initial.price ?? ''),
          originalPrice: initial.originalPrice != null ? String(initial.originalPrice) : '',
          sizes: { ...EMPTY.sizes, ...(initial.sizes || {}) },
        }
      : EMPTY
  )
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }))
  const toggleSize = (s) =>
    setF((p) => ({ ...p, sizes: { ...p.sizes, [s]: !p.sizes[s] } }))
  const toggleFlag = (k) => setF((p) => ({ ...p, [k]: !p[k] }))

  const submit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (!f.name.trim()) errs.name = 'Required'
    if (!f.brand.trim()) errs.brand = 'Required'
    if (!f.price || isNaN(Number(f.price))) errs.price = 'Enter a number'
    setErrors(errs)
    if (Object.keys(errs).length) return

    setSaving(true)
    try {
      await onSave({
        name: f.name.trim(),
        brand: f.brand.trim(),
        price: Number(f.price),
        originalPrice: f.originalPrice ? Number(f.originalPrice) : null,
        category: f.category,
        condition: f.condition,
        sizes: f.sizes,
        description: f.description.trim(),
        image: f.image.trim(),
        hoverImage: f.hoverImage.trim() || f.image.trim(),
        isNew: f.isNew,
        isDrop: f.isDrop,
        isSoldOut: f.isSoldOut,
        productCode: f.productCode.trim(),
        fitNotes: f.fitNotes.trim(),
        material: f.material.trim(),
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Text label="NAME" value={f.name} onChange={set('name')} error={errors.name} placeholder="Deconstructed Wool Overcoat" />
        <Text label="BRAND" value={f.brand} onChange={set('brand')} error={errors.brand} placeholder="Maison Margiela" />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Text label="PRICE €" value={f.price} onChange={set('price')} error={errors.price} placeholder="1290" type="number" />
        <Text label="WAS € (OPT)" value={f.originalPrice} onChange={set('originalPrice')} placeholder="1600" type="number" />
        <div>
          <label className="label-mono mb-2 block text-muted">CATEGORY</label>
          <select value={f.category} onChange={(e) => set('category')(e.target.value)} className="w-full border border-border-subtle bg-surface px-3 py-2 font-mono text-xs text-primary focus:border-accent-green focus:outline-none">
            {CATEGORIES.map((c) => <option key={c} value={c} className="bg-surface">{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label-mono mb-2 block text-muted">CONDITION</label>
          <select value={f.condition} onChange={(e) => set('condition')(e.target.value)} className="w-full border border-border-subtle bg-surface px-3 py-2 font-mono text-xs text-primary focus:border-accent-green focus:outline-none">
            {CONDITIONS.map((c) => <option key={c} value={c} className="bg-surface">{c}</option>)}
          </select>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <label className="label-mono mb-2 block text-muted">SIZES IN STOCK</label>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleSize(s)}
              className={`h-9 w-12 border font-mono text-[11px] transition ${
                f.sizes[s]
                  ? 'border-accent-green bg-accent-green/10 text-accent-green'
                  : 'border-border-subtle text-dim line-through'
              }`}
            >
              {s}
            </button>
          ))}
          <span className="self-center font-mono text-[10px] text-dim">
            (green = available)
          </span>
        </div>
      </div>

      <Text label="DESCRIPTION" value={f.description} onChange={set('description')} placeholder="Two punchy editorial sentences." as="textarea" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ImageInput label="MAIN IMAGE" value={f.image} onChange={set('image')} />
        <ImageInput label="HOVER IMAGE (OPT)" value={f.hoverImage} onChange={set('hoverImage')} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Text label="PRODUCT CODE" value={f.productCode} onChange={set('productCode')} placeholder="ARC-001" />
        <Text label="MATERIAL" value={f.material} onChange={set('material')} placeholder="100% Virgin Wool" />
        <Text label="FIT NOTES" value={f.fitNotes} onChange={set('fitNotes')} placeholder="Oversized — size down." />
      </div>

      {/* Flags */}
      <div className="flex flex-wrap gap-2">
        {[
          ['isNew', 'NEW'],
          ['isDrop', 'DROP'],
          ['isSoldOut', 'SOLD OUT'],
        ].map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => toggleFlag(k)}
            className={`border px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest transition ${
              f[k]
                ? 'border-accent-green bg-accent-green/10 text-accent-green'
                : 'border-border-subtle text-muted hover:text-primary'
            }`}
          >
            {f[k] ? '✓ ' : ''}{lbl}
          </button>
        ))}
      </div>

      <div className="flex gap-3 border-t border-border-subtle pt-5">
        <button
          type="submit"
          disabled={saving}
          className="bg-accent-green px-8 py-3 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary disabled:opacity-50"
        >
          {saving ? 'SAVING…' : initial ? 'SAVE CHANGES' : 'ADD PIECE'}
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
