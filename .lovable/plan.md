## Changes

### 1. Per-product reviews (`src/lib/reviews.ts`)
- Keep existing `REVIEWS` array as the generic homepage set.
- Add a `REVIEWS_BY_HANDLE: Record<string, Review[]>` map with entries for the bubble product and the popcorn product using the 10 + 15 review texts provided (all 5★, verified, names invented in the same Indian-name style as existing reviews).
- Add helper `getReviewsForHandle(handle: string): Review[]` that returns the handle-specific set if present, else falls back to `REVIEWS`.
- Handles to key on: needs confirmation from live Shopify data (best guess: `bubble-gun` / `bubble-machine` and `popcorn-maker` / `mini-popcorn-machine`). I'll grep the store's product list at build time and pick the exact handles; if uncertain I'll key on a substring match (`handle.includes("bubble")`, `handle.includes("popcorn")`) so it survives handle tweaks.

### 2. PDP uses per-product reviews (`src/routes/product.$handle.tsx`)
- Replace the imported `REVIEWS` with `getReviewsForHandle(handle)`.
- Keep `REVIEW_STATS` as-is (still shows 4.6 · 100+ reviews).

### 3. Homepage reviews unchanged
- Homepage `ReviewsGrid` keeps using the generic `REVIEWS` set — no change.

### 4. Clickable carousel (`src/routes/index.tsx`, `HeroCarousel`)
- Change the slide container from a `<div>` to a TanStack `<Link to="/product/$handle" params={{ handle }}>` per slide.
- Pass the full `products` array (not just images) into the slide list so each slide knows its handle.
- Keep autoplay, dots, sizing, and preload behavior identical. Add `aria-label={product.title}` on the link.

### Out of scope
- No copy/design changes elsewhere. No new dependencies.