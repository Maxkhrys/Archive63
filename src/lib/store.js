import { supabase, isSupabaseConfigured, MEDIA_BUCKET } from './supabase.js'
import seedProducts from '../data/products.json'

/* ============================================================
   Data store — unified API over Supabase (when configured) or
   a localStorage fallback seeded from the bundled data. Keeps
   the rest of the app on the existing camelCase product shape.
   ============================================================ */

const LS_PRODUCTS = 'archive63_admin_products'
const LS_DROPS = 'archive63_admin_drops'

const uid = () =>
  (crypto?.randomUUID?.() || 'id-' + Math.random().toString(36).slice(2, 10))

/* ---- mappers: DB row (snake_case) <-> app shape (camelCase) ---- */

export function rowToProduct(r) {
  return {
    id: String(r.id),
    name: r.name,
    brand: r.brand,
    price: Number(r.price) || 0,
    originalPrice: r.original_price != null ? Number(r.original_price) : null,
    category: r.category,
    condition: r.condition,
    sizes: r.sizes || {},
    description: r.description || '',
    image: r.image || '',
    hoverImage: r.hover_image || r.image || '',
    isNew: !!r.is_new,
    isDrop: !!r.is_drop,
    isSoldOut: !!r.is_sold_out,
    productCode: r.product_code || '',
    fitNotes: r.fit_notes || '',
    material: r.material || '',
  }
}

function productToRow(p) {
  return {
    name: p.name,
    brand: p.brand,
    price: p.price,
    original_price: p.originalPrice ?? null,
    category: p.category,
    condition: p.condition,
    sizes: p.sizes || {},
    description: p.description || '',
    image: p.image || '',
    hover_image: p.hoverImage || p.image || '',
    is_new: !!p.isNew,
    is_drop: !!p.isDrop,
    is_sold_out: !!p.isSoldOut,
    product_code: p.productCode || '',
    fit_notes: p.fitNotes || '',
    material: p.material || '',
  }
}

export function rowToDrop(r) {
  return {
    id: String(r.id),
    name: r.name,
    blurb: r.blurb || '',
    image: r.image || '',
    expiresAt: r.expires_at,
  }
}

function dropToRow(d) {
  return {
    name: d.name,
    blurb: d.blurb || '',
    image: d.image || '',
    expires_at: d.expiresAt,
  }
}

/* ---- localStorage helpers ---- */

function lsRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function lsWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

function seededProducts() {
  const existing = lsRead(LS_PRODUCTS, null)
  if (existing) return existing
  const seeded = seedProducts.map((p) => ({ ...p, id: String(p.id) }))
  lsWrite(LS_PRODUCTS, seeded)
  return seeded
}

// A couple of demo drops so the storefront isn't empty before any are created.
function seededDrops() {
  const existing = lsRead(LS_DROPS, null)
  if (existing) return existing
  const DAY = 86400000
  const seeded = [
    {
      id: uid(),
      name: 'FW26 — THE COLD ARCHIVE',
      blurb: 'Outerwear, leather and heavy knit. Limited run.',
      image:
        'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80',
      expiresAt: new Date(Date.now() + DAY * 6 + 3600000 * 7).toISOString(),
    },
    {
      id: uid(),
      name: 'THE VINTAGE VAULT',
      blurb: 'One-of-one archive finds. Never restocked.',
      image:
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80&sat=-40',
      expiresAt: new Date(Date.now() + DAY * 2 + 3600000 * 3).toISOString(),
    },
    {
      id: uid(),
      name: 'SS26 — SUN-BLEACHED',
      blurb: 'The spring archive. Sold out.',
      image:
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
      expiresAt: new Date(Date.now() - DAY * 5).toISOString(),
    },
  ]
  lsWrite(LS_DROPS, seeded)
  return seeded
}

/* ============================================================
   Public API
   ============================================================ */

export const usingSupabase = isSupabaseConfigured

// ---------- Products ----------

export async function listProducts() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data.map(rowToProduct)
  }
  return seededProducts()
}

export async function createProduct(p) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('products')
      .insert(productToRow(p))
      .select()
      .single()
    if (error) throw error
    return rowToProduct(data)
  }
  const list = seededProducts()
  const next = { ...p, id: uid() }
  lsWrite(LS_PRODUCTS, [next, ...list])
  return next
}

export async function updateProduct(id, p) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('products')
      .update(productToRow(p))
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return rowToProduct(data)
  }
  const list = seededProducts().map((x) => (x.id === id ? { ...x, ...p, id } : x))
  lsWrite(LS_PRODUCTS, list)
  return list.find((x) => x.id === id)
}

export async function deleteProduct(id) {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('products').delete().eq('id', id)
    if (error) throw error
    return
  }
  lsWrite(
    LS_PRODUCTS,
    seededProducts().filter((x) => x.id !== id)
  )
}

// ---------- Drops ----------

export async function listDrops() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('drops')
      .select('*')
      .order('expires_at', { ascending: true })
    if (error) throw error
    return data.map(rowToDrop)
  }
  return seededDrops()
}

export async function createDrop(d) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('drops')
      .insert(dropToRow(d))
      .select()
      .single()
    if (error) throw error
    return rowToDrop(data)
  }
  const list = seededDrops()
  const next = { ...d, id: uid() }
  lsWrite(LS_DROPS, [next, ...list])
  return next
}

export async function updateDrop(id, d) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('drops')
      .update(dropToRow(d))
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return rowToDrop(data)
  }
  const list = seededDrops().map((x) => (x.id === id ? { ...x, ...d, id } : x))
  lsWrite(LS_DROPS, list)
  return list.find((x) => x.id === id)
}

export async function deleteDrop(id) {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('drops').delete().eq('id', id)
    if (error) throw error
    return
  }
  lsWrite(
    LS_DROPS,
    seededDrops().filter((x) => x.id !== id)
  )
}

// ---------- Image upload ----------

/**
 * Upload an image file. With Supabase it goes to the public media bucket and
 * returns a public URL; without Supabase it returns a base64 data URL so the
 * admin still works locally.
 */
export async function uploadImage(file) {
  if (isSupabaseConfigured) {
    const ext = file.name.split('.').pop() || 'jpg'
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const { error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, file, { cacheControl: '3600', upsert: false })
    if (error) throw error
    const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)
    return data.publicUrl
  }
  return await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

/* ---- drop status helper ---- */
export function splitDrops(drops, now = Date.now()) {
  const active = []
  const past = []
  for (const d of drops) {
    const exp = d.expiresAt ? new Date(d.expiresAt).getTime() : 0
    if (exp > now) active.push(d)
    else past.push(d)
  }
  active.sort((a, b) => new Date(a.expiresAt) - new Date(b.expiresAt))
  past.sort((a, b) => new Date(b.expiresAt) - new Date(a.expiresAt))
  return { active, past }
}
