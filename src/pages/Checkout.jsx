import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../hooks/useCart.js'
import { formatPrice } from '../lib/format.js'
import { ArrowIcon, CheckIcon } from '../components/Icons.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FREE_SHIPPING_THRESHOLD = 150
const SHIPPING_FLAT = 6.5

function Field({ label, name, value, onChange, error, type = 'text', placeholder, autoComplete, className = '' }) {
  return (
    <div className={className}>
      <label className="label-mono mb-2 block text-muted">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`w-full border bg-transparent px-4 py-3 font-mono text-xs uppercase tracking-wider text-primary placeholder:text-dim focus:outline-none ${
          error ? 'border-red-500/70' : 'border-border-subtle focus:border-accent-green'
        }`}
      />
      {error && (
        <p className="mt-1 font-mono text-[10px] uppercase text-red-400">{error}</p>
      )}
    </div>
  )
}

function Summary({ items, subtotal, shipping, total }) {
  return (
    <aside className="border border-border-subtle bg-surface p-6">
      <h2 className="label-mono mb-5 text-accent-green">ORDER SUMMARY</h2>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.key} className="flex gap-3">
            <div className="relative h-[64px] w-[48px] shrink-0 overflow-hidden bg-raised">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="h-full w-full object-cover"
                onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
              />
              <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-accent-green font-mono text-[9px] font-bold text-void">
                {item.quantity}
              </span>
            </div>
            <div className="flex flex-1 justify-between gap-2">
              <div>
                <p className="label-mono text-muted">{item.brand}</p>
                <p className="font-display text-sm text-primary">{item.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
                  SIZE {item.size}
                </p>
              </div>
              <span className="font-mono text-xs text-primary">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-2 border-t border-border-subtle pt-4">
        <Row label="SUBTOTAL" value={formatPrice(subtotal)} />
        <Row label="SHIPPING" value={shipping === 0 ? 'FREE' : formatPrice(shipping)} />
        <div className="mt-2 flex items-center justify-between border-t border-border-subtle pt-3">
          <span className="font-mono text-sm font-bold uppercase tracking-wider text-primary">
            TOTAL
          </span>
          <span className="font-mono text-base text-primary">{formatPrice(total)}</span>
        </div>
      </div>
    </aside>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="label-mono text-muted">{label}</span>
      <span className="font-mono text-xs text-primary">{value}</span>
    </div>
  )
}

export default function Checkout() {
  const { items, cartSubtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1 = details, 2 = payment, 3 = done
  const [orderNo] = useState(
    () => 'ARC' + Math.random().toString(36).slice(2, 8).toUpperCase()
  )

  const [form, setForm] = useState({
    email: '',
    name: '',
    address: '',
    city: '',
    county: '',
    eircode: '',
    card: '',
    expiry: '',
    cvc: '',
  })
  const [errors, setErrors] = useState({})

  const shipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cartSubtotal === 0 ? 0 : SHIPPING_FLAT
  const total = cartSubtotal + shipping

  const set = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const validateDetails = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Required'
    if (!form.email.trim()) next.email = 'Required'
    else if (!EMAIL_RE.test(form.email)) next.email = 'Enter a valid email'
    if (!form.address.trim()) next.address = 'Required'
    if (!form.city.trim()) next.city = 'Required'
    if (!form.county.trim()) next.county = 'Required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const validatePayment = () => {
    const next = {}
    const digits = form.card.replace(/\s/g, '')
    if (!digits) next.card = 'Required'
    else if (!/^\d{12,19}$/.test(digits)) next.card = 'Enter a 16-digit card number'
    if (!/^\d{2}\s*\/\s*\d{2}$/.test(form.expiry)) next.expiry = 'MM / YY'
    if (!/^\d{3,4}$/.test(form.cvc)) next.cvc = '3 digits'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const goPay = (e) => {
    e.preventDefault()
    if (validateDetails()) {
      setStep(2)
      window.scrollTo(0, 0)
    }
  }

  const placeOrder = (e) => {
    e.preventDefault()
    if (!validatePayment()) return
    // Front-end demo only — no card data is transmitted or stored.
    console.log('[ARCHIVE63] order placed:', {
      orderNo,
      email: form.email,
      items: items.map((i) => ({ id: i.id, size: i.size, qty: i.quantity })),
      total,
    })
    clearCart()
    setStep(3)
    window.scrollTo(0, 0)
  }

  // Empty cart (and not on the confirmation screen)
  if (items.length === 0 && step !== 3) {
    return (
      <div className="grid min-h-[60vh] place-items-center px-6 text-center">
        <div>
          <p className="font-display text-3xl font-bold uppercase text-primary">
            Your bag is empty
          </p>
          <Link
            to="/shop"
            className="label-mono mt-4 inline-flex items-center gap-2 text-accent-green"
          >
            EXPLORE THE ARCHIVE <ArrowIcon width="16" height="16" />
          </Link>
        </div>
      </div>
    )
  }

  // Confirmation
  if (step === 3) {
    return (
      <div className="grid min-h-[70vh] place-items-center px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg"
        >
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-accent-green text-accent-green">
            <CheckIcon width="28" height="28" />
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold uppercase tracking-tight text-primary md:text-5xl">
            Order Confirmed
          </h1>
          <p className="mt-4 text-muted">
            Thanks, {form.name.split(' ')[0]}. Your archive pieces are reserved.
            A confirmation has been sent to{' '}
            <span className="text-primary">{form.email}</span>.
          </p>
          <p className="mt-6 font-mono text-sm uppercase tracking-widest text-accent-green">
            ORDER {orderNo}
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block bg-accent-green px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary"
          >
            CONTINUE SHOPPING
          </Link>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-wider text-dim">
            Demo store · no payment was taken
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="px-6 py-12 md:px-10 md:py-16">
      {/* Header + steps */}
      <div className="mb-10 flex flex-col gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-end md:justify-between">
        <h1 className="font-display text-5xl font-bold uppercase tracking-tight text-primary md:text-7xl">
          Checkout
        </h1>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest">
          <button
            onClick={() => setStep(1)}
            className={step === 1 ? 'text-accent-green' : 'text-muted hover:text-primary'}
          >
            01 Details
          </button>
          <span className="text-dim">/</span>
          <span className={step === 2 ? 'text-accent-green' : 'text-dim'}>
            02 Payment
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:gap-16">
        <div>
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.form
                key="details"
                onSubmit={goPay}
                noValidate
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-5"
              >
                <h2 className="label-mono text-accent-green">CONTACT &amp; SHIPPING</h2>
                <Field label="EMAIL" name="email" type="email" value={form.email} onChange={set} error={errors.email} placeholder="you@email.com" autoComplete="email" />
                <Field label="FULL NAME" name="name" value={form.name} onChange={set} error={errors.name} placeholder="Your name" autoComplete="name" />
                <Field label="ADDRESS" name="address" value={form.address} onChange={set} error={errors.address} placeholder="Street address" autoComplete="street-address" />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <Field label="TOWN / CITY" name="city" value={form.city} onChange={set} error={errors.city} placeholder="Kilcoole" autoComplete="address-level2" />
                  <Field label="COUNTY" name="county" value={form.county} onChange={set} error={errors.county} placeholder="Wicklow" autoComplete="address-level1" />
                  <Field label="EIRCODE" name="eircode" value={form.eircode} onChange={set} placeholder="A63 Y4T8" autoComplete="postal-code" />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 bg-accent-green py-4 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary sm:w-auto sm:px-12"
                >
                  CONTINUE TO PAYMENT <ArrowIcon width="16" height="16" />
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="payment"
                onSubmit={placeOrder}
                noValidate
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-5"
              >
                <h2 className="label-mono text-accent-green">PAYMENT</h2>
                <div className="border border-border-subtle bg-surface px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-muted">
                  Demo checkout — do not enter real card details. No payment is processed.
                </div>
                <Field label="CARD NUMBER" name="card" value={form.card} onChange={set} error={errors.card} placeholder="4242 4242 4242 4242" autoComplete="off" />
                <div className="grid grid-cols-2 gap-5">
                  <Field label="EXPIRY" name="expiry" value={form.expiry} onChange={set} error={errors.expiry} placeholder="MM / YY" autoComplete="off" />
                  <Field label="CVC" name="cvc" value={form.cvc} onChange={set} error={errors.cvc} placeholder="123" autoComplete="off" />
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="bg-accent-green px-12 py-4 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary"
                  >
                    PLACE ORDER · {formatPrice(total)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="border border-border-subtle px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest text-primary transition hover:border-accent-green hover:text-accent-green"
                  >
                    BACK
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <button
            onClick={() => navigate('/shop')}
            className="mt-8 font-mono text-[11px] uppercase tracking-wider text-muted transition hover:text-accent-green"
          >
            ← Continue shopping
          </button>
        </div>

        <Summary items={items} subtotal={cartSubtotal} shipping={shipping} total={total} />
      </div>
    </div>
  )
}
