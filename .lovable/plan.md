## 1. Product-specific reviews (bubble gun + popcorn maker)

Edit `src/lib/reviews.ts`:
- Add two new arrays of `ReviewTemplate`-style entries (rating + text + name, `verified: true`), using the exact copy you pasted — 10 bubble reviews and 15 popcorn reviews, as-is (no rewrites, keeping the lowercase/emoji/voice).
- Add a keyword map, e.g.:
  - bubble → matches product handle/title containing "bubble"
  - popcorn → matches product handle/title containing "popcorn"
- Update `reviewsForProduct(productId, title, count)` to also accept the handle (or just match on title): if the title/handle matches a keyed pool, return reviews from that pool (deterministic order via existing hash, sliced to `count`, default 6). Otherwise fall back to the current generic `{name}` templated pool.

Edit `src/routes/product.$handle.tsx`:
- Pass the product handle into `reviewsForProduct` so bubble/popcorn PDPs pick up the curated reviews. Home page reviews stay generic (unchanged).

No other review copy changes; existing generic pool stays for all other products.

## 2. Clickable hero carousel slides

Edit `src/routes/index.tsx` (`HeroCarousel`):
- Track each slide's product handle alongside its image (change `slides` to `products.map(p => ({ image, handle: p.node.handle }))`).
- Wrap each slide's `<img>` in a TanStack `<Link to="/product/$handle" params={{ handle }}>` so tapping/clicking the current slide navigates to that product's PDP.
- Keep autoplay, dots, and existing styling intact; link fills the slide (`block w-full h-full`).

## Notes
- Only the two files above change: `src/lib/reviews.ts` and `src/routes/index.tsx` (plus one line in `src/routes/product.$handle.tsx` to pass handle).
- No design system, styling, or Shopify/cart logic changes.
