# Promo name verification + real Shopify cart total

## 1. Promo name: verified, no change needed

The literal value being sent on the gift line, read straight from `src/lib/shopify.ts` (byte-inspected, no hidden whitespace or smart punctuation):

```text
Buy 3 Get 1 Free!
```

Full attribute set sent only on the gift line (paid DIY Bricks lines send no attributes):

```text
_free_product    = true
_rule_id         = free_gift_tier_0
_kite_promo_name = Buy 3 Get 1 Free!
```

Character-by-character: `B u y` space `3` space `G e t` space `1` space `F r e e !` — capital B, G, F, single spaces, ASCII exclamation mark, no leading or trailing space. Compare this against the campaign title in the Kite dashboard; if Kite's title differs in any way (e.g. "Buy 3 Get 1 Free" without `!`, or "Buy 3, Get 1 Free!"), tell me the exact title and I will change the constant to match.

## 2. Cart total bug: still present, needs fixing

Confirmed not fixed. The cart drawer total is computed locally:

```text
totalPrice = sum(paid item price x quantity)   // client-side guess
```

It never asks Shopify what the cart actually costs, so it cannot reflect the Kite discount, taxes, or any other backend adjustment. That is the source of the wrong number.

### Change

- Extend the cart query in `src/lib/shopify.ts` to also request `cost { subtotalAmount { amount currencyCode } totalAmount { amount currencyCode } }` and `totalQuantity`.
- In `src/stores/cartStore.ts`, store the returned cost on the store (`cartCost`) whenever `syncCart` runs, and re-sync after every mutation (add, update quantity, remove, add gift, remove gift) so the number tracks the real cart.
- In `src/components/CartDrawer.tsx`, render the Shopify-returned subtotal instead of the locally summed `totalPrice`. Fall back to the local sum only while the first sync is in flight, and show a small note that final discounts apply at checkout.
- Audit for other "assumed" client-side math: the only other place is the per-line price display, which stays as the variant's own price (that is a line price, not a total, so it is correct).

## Verification

- Add 3 DIY Bricks, pick a gift, and confirm the drawer total equals Shopify's cart subtotal in the Storefront API response.
- Change a quantity and confirm the total updates from the API, not from local arithmetic.
- Confirm the gift line shows at zero cost or as a discount at `checkout.adultmoney.co`.
