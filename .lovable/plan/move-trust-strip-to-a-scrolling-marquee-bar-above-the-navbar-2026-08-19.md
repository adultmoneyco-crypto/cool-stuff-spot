# Move trust strip to a scrolling marquee bar above the navbar

## What changes

1. **New marquee bar above the navbar** — Add a thin announcement bar at the very top of the page (above `SiteHeader`) that scrolls horizontally (marquee) through the trust items plus a new **FREE SHIPPING** entry.
   - Items: `✓ FREE SHIPPING`, `✓ VERIFIED SELLER`, `✓ DISPATCHED IN 24H`, `✓ QUALITY CHECKED`, `✓ SECURE CHECKOUT`
   - Implemented as a CSS keyframe marquee (`@keyframes marquee` translateX) in `src/styles.css`, content duplicated for seamless loop. Prefers-reduced-motion safe (pause animation).
   - Bar is sticky alongside the header (single sticky container: marquee + nav) so it stays visible, OR scrolls away — I'll make it **non-sticky** (scrolls away) so the nav remains the sticky element, matching common e-commerce announcement bars. (If you'd prefer it pinned, say so.)

2. **Remove the existing TrustStrip** — Delete the `TrustStrip` component and its `<TrustStrip />` usage from `src/routes/index.tsx` (lines ~60 and ~198-209).

## Files touched

- `src/components/SiteHeader.tsx` — render the marquee bar above the header `<header>`, or export a combined `TopBar` + `SiteHeader`.
- `src/styles.css` — add `@keyframes marquee` + `.marquee` utilities and a reduced-motion guard.
- `src/routes/index.tsx` — remove `TrustStrip` component and its render.

## Not changing
- Product pages, cart, reviews, or any other logic. Marquee is purely presentational.
