import { useState } from 'react'
import { motion } from 'framer-motion'
import { InstagramIcon, TikTokIcon } from '../components/Icons.jsx'

const SUBJECTS = ['General', 'Wholesale', 'Press', 'Sell to us']

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'General',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Required'
    if (!form.email.trim()) next.email = 'Required'
    else if (!EMAIL_RE.test(form.email)) next.email = 'Enter a valid email'
    if (!form.message.trim()) next.message = 'Required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    console.log('[ARCHIVE63] contact form:', form)
    setSent(true)
  }

  const inputCls = (k) =>
    `w-full border bg-transparent px-4 py-3.5 font-mono text-xs uppercase tracking-wider text-primary placeholder:text-dim focus:outline-none ${
      errors[k] ? 'border-red-500/70' : 'border-border-subtle focus:border-accent-green'
    }`

  return (
    <div className="px-6 py-14 md:px-10 md:py-16">
      <section className="border-b border-border-subtle pb-10">
        <h1 className="font-display text-[clamp(2.5rem,9vw,7rem)] font-bold uppercase leading-[0.85] tracking-tight text-primary">
          Contact
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          QUESTIONS, WHOLESALE, PRESS &amp; CONSIGNMENT
        </p>
      </section>

      <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
        {/* Form */}
        <div>
          {sent ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-accent-green bg-surface p-10 text-center"
            >
              <p className="font-display text-3xl font-bold uppercase text-primary">
                Message sent
              </p>
              <p className="mt-3 text-muted">
                Thanks, {form.name.split(' ')[0]}. We'll be in touch within two
                business days.
              </p>
              <button
                onClick={() => {
                  setSent(false)
                  setForm({ name: '', email: '', subject: 'General', message: '' })
                }}
                className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-accent-green"
              >
                SEND ANOTHER →
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="label-mono mb-2 block text-muted">NAME</label>
                  <input
                    value={form.name}
                    onChange={set('name')}
                    placeholder="YOUR NAME"
                    className={inputCls('name')}
                  />
                  {errors.name && (
                    <p className="mt-1 font-mono text-[10px] uppercase text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label className="label-mono mb-2 block text-muted">EMAIL</label>
                  <input
                    value={form.email}
                    onChange={set('email')}
                    placeholder="YOU@EMAIL.COM"
                    className={inputCls('email')}
                  />
                  {errors.email && (
                    <p className="mt-1 font-mono text-[10px] uppercase text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="label-mono mb-2 block text-muted">SUBJECT</label>
                <select
                  value={form.subject}
                  onChange={set('subject')}
                  className="w-full border border-border-subtle bg-surface px-4 py-3.5 font-mono text-xs uppercase tracking-wider text-primary focus:border-accent-green focus:outline-none"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s} className="bg-surface">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label-mono mb-2 block text-muted">MESSAGE</label>
                <textarea
                  value={form.message}
                  onChange={set('message')}
                  rows={6}
                  placeholder="TELL US MORE…"
                  className={inputCls('message')}
                />
                {errors.message && (
                  <p className="mt-1 font-mono text-[10px] uppercase text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-accent-green py-4 font-mono text-xs font-bold uppercase tracking-widest text-void transition hover:bg-primary sm:w-auto sm:px-12"
              >
                SEND
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <aside className="space-y-8">
          <div>
            <h3 className="label-mono text-accent-green">STORE</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Archive63
              <br />
              Kilcoole
              <br />
              Co. Wicklow, A63 Y4T8
              <br />
              Ireland
            </p>
          </div>

          <div>
            <h3 className="label-mono text-accent-green">OPENING HOURS</h3>
            <p className="mt-3 font-mono text-sm text-primary">
              MON – SUN
              <br />
              <span className="text-muted">12:00 – 20:00</span>
            </p>
          </div>

          <div>
            <h3 className="label-mono text-accent-green">EMAIL</h3>
            <a
              href="mailto:hello@archive63.ie"
              className="mt-3 block font-mono text-sm text-primary transition hover:text-accent-green"
            >
              hello@archive63.ie
            </a>
          </div>

          <div>
            <h3 className="label-mono text-accent-green">FOLLOW</h3>
            <a
              href="https://instagram.com/archive63__"
              target="_blank"
              rel="noreferrer"
              className="mt-3 block font-mono text-sm text-primary transition hover:text-accent-green"
            >
              @archive63__
            </a>
            <div className="mt-3 flex items-center gap-4 text-muted">
              <a
                href="https://instagram.com/archive63__"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram @archive63__"
                className="transition hover:text-accent-green"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="transition hover:text-accent-green"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          <div className="border-t border-border-subtle pt-8">
            <h3 className="label-mono text-accent-green">SELL TO US</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Got archive pieces worth keeping? We buy and take consignment on
              designer and vintage clothing. Send photos, sizing and condition via
              the form — select <span className="text-primary">"Sell to us"</span> —
              and we'll come back with an offer.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
