# Fix: checkout must be a top-level navigation with an intact session

## Problem

- Buy Now / Cash Out currently do `window.location.href = checkoutUrl`. Inside any framed context (the Lovable preview, and any embed) this navigates the **iframe**, so Shopify checkout renders inside the frame. Shopify checkout is not framable — it loses the cart cookie, so items disappear and inventory checks report false out-of-stock.
- `formatCheckoutUrl` in `src/lib/shopify.ts` rewrites the returned `checkoutUrl` host to `checkout.adultmoney.co`. Because the cart was created against `1fkhcv-di.myshopify.com`, a hand-swapped host arrives without the session Shopify expects; Shopify then treats it as a new (empty) cart. The correct path is to let Shopify's own redirect send the shopper to `checkout.adultmoney.co` — Shopify does that automatically once the domain is configured as the checkout subdomain.

## Changes

1. **`src/lib/shopify.ts`**
   - Stop overwriting `url.hostname`. Keep only the `channel=online_store` query param. Return Shopify's original checkout URL so the session cookie/domain match; Shopify's own redirect will send the user to `checkout.adultmoney.co`.

2. **Add `src/lib/checkout.ts`** with a single helper `goToCheckout(url: string)` that always performs a **top-level** navigation:
   - Try `window.top.location.href = url`.
   - If cross-origin access to `window.top` throws (framed by a different origin), fall back to `window.open(url, '_top')`, then `window.location.href = url` as a last resort.
   - This guarantees checkout replaces the whole tab, never loads inside an iframe.

3. **Use `goToCheckout` everywhere checkout is triggered** (replaces the current `window.location.href = ...` calls):
   - `src/components/CartDrawer.tsx` → `handleCheckout`
   - `src/routes/product.$handle.tsx` → `onBuyNow` (both the desktop and sticky mobile buttons use the same handler)
   - `src/components/ProductCard.tsx` → `onBuyNow`

No other business logic, styling, or cart-state code changes.

## Why this fixes it

- Top-level navigation means Shopify checkout is never framed, so its session cookies and stock checks behave normally.
- Preserving Shopify's returned host keeps the cart session intact; Shopify then does the `myshopify.com → checkout.adultmoney.co` redirect itself, which is the supported way to land shoppers on the custom checkout subdomain.
