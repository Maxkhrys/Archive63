# ARCHIVE63

A premium, editorial e-commerce front-end for **Archive63** — a mixed new & vintage
multi-brand store (streetwear, footwear, accessories & curated vintage; buy / sell /
trade / consignment) based in Kilcoole, Co. Wicklow, Ireland. Open 7 days, 12–8pm.

Dark, street-luxury, magazine-grade. Built as a fully interactive (front-end only)
storefront: cart, wishlist, filtering, drops with live countdowns, lookbook and more.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS** with a fully custom design-token theme
- **Framer Motion** for animation (all motion respects `prefers-reduced-motion`)
- **React Router v6** with route-based code splitting (`React.lazy` + `Suspense`)
- **React Context** for cart + wishlist (persisted to `localStorage`)
- Product data from `src/data/products.json`

## Design system

| Token | Value |
| --- | --- |
| `bg-void` | `#000000` |
| `bg-surface` | `#0D0D0D` |
| `bg-raised` | `#141414` |
| `text-primary` | `#FFFFFF` |
| `text-muted` | `#888888` |
| `accent-green` | `#7BA05B` |

Type: **Space Grotesk** (display), **Inter** (body), **Space Mono** (labels/prices),
**Cormorant Garamond** (editorial accents). Site-wide SVG grain overlay, 1px subtle
borders, thin green scrollbar.

## Routes

`/` · `/shop` · `/product/:id` · `/drops` · `/lookbook` · `/about` · `/contact`
· `/checkout` · `/admin`

## Admin panel

`/admin` lets staff manage clothes (price, sizes, images, flags) and drops (with
an expiry timer that auto-moves the drop to "Previous" when it ends). Data is
stored in **Supabase** when configured, otherwise in a localStorage demo mode
(login password `archive63`). See [ADMIN_SETUP.md](ADMIN_SETUP.md) for the full
Supabase setup (schema, auth, env vars).

## Develop

```bash
npm install
npm run dev      # http://localhost:4323
npm run build
npm run preview
```

## Notes

- The logo is recreated as a crisp SVG wordmark at `public/archive63.svg` and used
  throughout (nav, footer, favicon). Swap in a raster `archive63.jpeg` if preferred.
- Product imagery is sourced from Unsplash; a graceful dark fallback renders if any
  remote image fails to load.
- All forms (newsletter, contact, drop notifications) are front-end only and
  `console.log` on submit. Checkout is intentionally disabled ("Coming soon").
