## Goals

1. Improve Lighthouse metrics (FCP 2.9s, LCP 3.7s, render-blocking 1.2s, image delivery 247 KiB savings).
2. Make PDP "Only N left in stock" pseudo-random and rotate every few hours.
3. Make PDP discount % pseudo-random per product and rotate on the same cadence, so both feel real instead of hardcoded.

## 1. Performance fixes

**Kill render-blocking Google Fonts (biggest single win, ~1.2s)**
- In `src/routes/__root.tsx`, remove the blocking `<link rel="stylesheet" href="fonts.googleapis.com/...">`.
- Load it non-blocking via `media="print"` + `onLoad="this.media='all'"` swap, with a `<noscript>` fallback. Keep the `preconnect` hints.
- Trim the font request to weights actually used: Space Grotesk 500/700, Space Mono 700, drop Pixelify Sans if unused (verify with rg during build; if used on the logo mark only, keep 700 only).

**Preload the LCP image**
- Homepage LCP is the first hero carousel slide. Add a per-route `head().links` preload in `src/routes/index.tsx` for the first product image URL, resolved from loader data, with `as: "image"`, `fetchpriority: "high"`.
- PDP LCP is the hero product image — add the same preload in `src/routes/product.$handle.tsx` head() using `loaderData.images.edges[0].node.url`.

**Image delivery (~247 KiB)**
- Shopify CDN supports on-the-fly resizing via query params. Add a tiny helper `shopifyImg(url, { width, height })` in `src/lib/shopify.ts` that appends `?width=...&height=...` (Shopify serves WebP/AVIF automatically via Accept negotiation).
- Use it in `ProductCard` (card image ~600px), `HeroCarousel` (~900px), PDP hero (~1200px) and thumbnails (~160px), and Footer/Header logo. Add `sizes` + `srcset` on the card and hero images.

**Cache lifetimes (7 KiB) & network dependency tree**
- Minor; largely resolved once fonts are non-blocking. No code needed beyond the above.

## 2. Realistic rotating stock + discount

Add `src/lib/urgency.ts` with a deterministic-per-product, time-bucketed pseudo-random:

```ts
// Rotates every N hours. Same product+bucket => same numbers => no hydration mismatch.
export function stockLeft(id: string, bucketHours = 3): number { ... } // range 4–19
export function discountPct(id: string, bucketHours = 6): number { ... } // range 28–52, snapped to 5
```

Implementation: hash `productId + Math.floor(Date.now() / (bucketHours*3600_000))` with a small string hash (mulberry32-style) → map to range.

Wire into `src/routes/product.$handle.tsx`:
- Replace hardcoded `Only 12 left in stock` with `stockLeft(product.id)`.
- Replace fixed 0.59 discount calc with `discountPct(product.id)` → `compareAt = round(priceNum / (1 - pct/100) / 10) * 10`.
- Values are computed at render; identical on SSR + client for the same bucket → no CLS/hydration issue.

## Out of scope

- No visual redesign, copy changes, or new sections.
- No changes to cart/checkout logic.

## Technical notes

- Non-blocking font pattern: `<link rel="stylesheet" href="..." media="print" onLoad="this.media='all'">` — allowed via TanStack head `links` (extra attrs pass through as element props).
- Shopify CDN: `cdn.shopify.com/.../image.jpg?width=600` works without auth; server returns AVIF/WebP when the browser supports it.
- The urgency helper must be pure (no `Math.random()` at render) so SSR output matches hydration.
