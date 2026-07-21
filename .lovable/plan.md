## Problem
All checkout call sites already use `window.location.href = url` (CartDrawer, ProductCard, PDP) — no `window.open` / `_blank` remain. So the "new tab" behavior is coming from the runtime environment, not the code:

- Inside the Lovable preview the app runs in a sandboxed iframe. A same-origin `window.location.href` assignment to an external domain (`checkout.adultmoney.co`) is often blocked/opened in a new tab by the iframe sandbox — this is preview-only, not what real users on `adultmoney.co` see.
- On the published site the same code will navigate the top window in the same tab, unless the site itself is being embedded somewhere.

## Fix
Make the navigation always target the top-level window so it works identically in the preview iframe and on the live site:

1. Add a `goToCheckout(url)` helper in `src/lib/shopify.ts` that:
   - Tries `window.top.location.href = url` (falls through gracefully if cross-origin blocks it).
   - Falls back to `window.location.assign(url)`.
2. Replace the three inline `window.location.href = url` call sites with `goToCheckout(url)`:
   - `src/components/CartDrawer.tsx` (`handleCheckout`)
   - `src/components/ProductCard.tsx` (`onBuyNow`)
   - `src/routes/product.$handle.tsx` (Buy-now handler)

## Verification
- Confirm no `window.open` / `_blank` remain (`rg`).
- Test Buy Now from PDP, Buy Now from grid card, and Cash Out from cart drawer — all should navigate the current tab to `checkout.adultmoney.co/...`.

Note: if you're only seeing the new-tab behavior inside the Lovable preview, that's the iframe sandbox and it will already behave correctly on the published `adultmoney.co` site — the helper above just makes it consistent in both places.