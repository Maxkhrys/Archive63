# ARCHIVE63 — Admin & Supabase setup

The site has a built-in admin panel at **`/admin`** for managing clothes and drops.

- **No setup needed to try it:** without Supabase configured the app runs in
  *local demo mode* — data is saved to your browser's localStorage and the admin
  login password is `archive63`. Great for a look around, but changes only live
  in that one browser.
- **For the real, shared store**, connect Supabase (below). Then edits persist in
  a real database, show to every customer instantly, image uploads go to cloud
  storage, and admin login uses real email + password accounts.

---

## 1. Create a Supabase project

1. Go to <https://supabase.com> → **New project** (the free tier is fine).
2. Once it's ready, open **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** key → `VITE_SUPABASE_ANON_KEY`

## 2. Create the database

1. In Supabase: **SQL Editor → New query**.
2. Paste the contents of [`supabase/schema.sql`](supabase/schema.sql) and **Run**.
   This creates the `products` and `drops` tables, security rules (public can
   read, only signed-in admins can write), and the `media` image bucket.
3. *(Optional)* Run [`supabase/seed.sql`](supabase/seed.sql) the same way to load
   the 16 demo pieces + sample drops, so the shop isn't empty. Skip it if you'd
   rather start blank and add everything yourself in the admin.

## 3. Create your admin login

In Supabase: **Authentication → Users → Add user** → enter an email + password.
That's the login you'll use at `/admin`. (Add as many staff as you like.)

> Tip: under **Authentication → Providers → Email**, you can turn *off*
> "Confirm email" so new staff logins work immediately without a verification step.

## 4. Add the keys

**Local development** — create a `.env` file in the project root:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

**Production (Vercel)** — Project → **Settings → Environment Variables** → add the
same two variables → **Redeploy**.

## 5. Done

Visit `/admin`, sign in with the email + password you created, and start adding
clothes and drops. Everything you add appears on the live storefront immediately.

---

### How drops work

Each drop has an **expiry date/time**. While it's in the future the drop shows on
`/drops` with a live countdown ("ENDS IN…"). The moment it expires it moves itself
to **Previous Drops** (sold out) — no manual step. Set the timer when you create
or edit a drop.

### Notes

- The `anon` key is safe to expose in the browser — security is enforced by the
  Row Level Security policies in `schema.sql` (writes require a logged-in admin).
- Images can be **uploaded** (stored in Supabase) or added by **pasting a URL**.
