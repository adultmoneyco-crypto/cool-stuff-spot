# Add FREE SHIPPING to the homepage and PDP trust strips

## What changes

1. **Homepage hero pill** (`src/routes/index.tsx`, line ~164) — currently `HAND-PICKED · SHIPS IN 24H`. Prepend **FREE SHIPPING** so it reads:
   `FREE SHIPPING · HAND-PICKED · SHIPS IN 24H`
   (FREE SHIPPING first, per your request.)

2. **PDP trust badges** (`src/routes/product.$handle.tsx`, line ~285) — the badge array is currently:
   `["Verified seller", "Ships in 24h", "Secure checkout", "Quality checked", "Ships across India"]`
   Prepend **"Free shipping"** so the rendered order is:
   `✓ FREE SHIPPING · ✓ VERIFIED SELLER · ✓ SHIPS IN 24H · ✓ SECURE CHECKOUT · ✓ QUALITY CHECKED · ✓ SHIPS ACROSS INDIA`
   (FREE SHIPPING first.)

## Files touched
- `src/routes/index.tsx` — one string edit in the hero pill.
- `src/routes/product.$handle.tsx` — one array element prepend.

## Not changing
- The top scrolling marquee bar (already has FREE SHIPPING first), product data, reviews, or any logic.
