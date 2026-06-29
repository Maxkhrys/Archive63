// Hardcoded placeholder drops. Future dates are derived as offsets from load
// time so the countdown timers always remain in the future for the demo.
const DAY = 86400000

export const activeDrops = [
  {
    id: 'drop-fw26',
    name: 'FW26 — THE COLD ARCHIVE',
    blurb: 'Outerwear, leather and heavy knit. Limited run.',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
    targetDate: Date.now() + DAY * 6 + 3600000 * 7,
    live: false,
  },
  {
    id: 'drop-vintage-vault',
    name: 'THE VINTAGE VAULT',
    blurb: 'One-of-one archive finds. Never restocked.',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
    targetDate: Date.now() - 1000,
    live: true,
  },
  {
    id: 'drop-house-label',
    name: 'ARCHIVE63 OWN LABEL — 02',
    blurb: 'House-cut staples, made in Kilkenny.',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    targetDate: Date.now() + DAY * 21 + 3600000 * 4,
    live: false,
  },
]

export const pastDrops = [
  {
    id: 'past-ss26',
    name: 'SS26 — SUN-BLEACHED',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'past-margiela',
    name: 'MARGIELA ARCHIVE EDIT',
    image:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'past-denim',
    name: 'THE DENIM CHAPTER',
    image:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=80',
  },
]
