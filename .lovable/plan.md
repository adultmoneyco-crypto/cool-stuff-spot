# Remove tiered discount, add Buy 3 Get 1 Free gift picker

## 1. Remove the old tiered discount everywhere

- Delete `src/components/DiyBrickDiscountTracker.tsx` (progress bar, tier markers, "unlock 10%/15% off" messaging).
- Delete `DIY_BRICK_TIERS` from `src/lib/microBricks.ts`.
- Remove its usage from:
  - `src/routes/diy-bricks.tsx` (tracker under the title)
  - `src/routes/product.$handle.tsx` (tracker above the Buy it now button)
  - `src/components/CartDrawer.tsx` (`CartDiyBrickTracker` above totals)
- Replace the homepage promo banner (`DiyBricksPromoBanner` in `src/routes/index.tsx`) with new copy: "Buy 3 DIY Bricks, get 1 free" plus "pick your free brick at checkout time", still linking to `/diy-bricks`. Same styling, same position between the hero and the DIY Bricks tiles.

## 2. Free gift picker (Buy 3, get 1 free)

All 8 DIY Bricks are eligible as gifts. The gift line itself does not count toward the 3-item threshold.

### Behaviour

- Count = total quantity of DIY Bricks lines in the cart, excluding the line flagged as the gift.
- Below 3: show a small nudge in the cart drawer, "Add N more DIY Bricks to get one free". On DIY Bricks product and collection pages, show the same short offer note (no progress bar).
- At 3 or more, no gift chosen yet: show the picker, a compact grid of the 8 DIY Bricks (image, name, "Free") with a select action.
- Selecting one calls `cartLinesAdd` with that product's first available variant, quantity 1, so it becomes a real Shopify cart line. Shopify's Kite function applies the 100% off at checkout.
- Once chosen: show "Your free brick: <name>" with Change and Remove actions. Change removes the current gift line and adds the newly picked one. Remove deletes the gift line.
- If the paid DIY Bricks count drops below 3 (quantity decrease or line removal), the gift line is removed automatically and the picker reverts to the nudge state.
- Everything reads from the Zustand cart store, so it updates live in the open drawer with no reload.

### Where it appears

- Cart drawer, above the totals block (replacing the removed tracker slot).
- DIY Bricks collection page and the 8 DIY Bricks product pages: a one line offer callout ("Buy 3, get 1 free. Pick your free brick in the cart.") in the spot the tracker used to occupy. The picker itself lives only in the cart.

## Technical notes

- `CartItem` in `src/stores/cartStore.ts` gets an optional `isGift?: boolean`, persisted with the rest of the cart. New store actions `addGift(product, variantId)` and `removeGift()` wrap the existing `cartLinesAdd` / `cartLinesRemove` helpers in `src/lib/shopify.ts`; no new mutations needed.
- Guard so a gift line is never merged with a paid line of the same variant: the gift is tracked by its own `lineId` and matched by `isGift`, not by `variantId`.
- New `src/components/FreeGiftPicker.tsx` plus a `FREE_GIFT_THRESHOLD = 3` constant in `src/lib/microBricks.ts`, one place to edit if the Kite rule changes.
- Gift products are read from the already-cached products query (`PRODUCTS_QUERY`), filtered by `MICRO_BRICK_HANDLES`, so no extra fetch.
- Auto-removal runs in an effect in the cart drawer whenever the paid count changes.

## Verification

- Add 3 DIY Bricks, confirm the picker appears, pick one, confirm a real line item appears in the cart and in the Shopify checkout URL contents.
- Change and remove the gift, confirm lines update in Shopify.
- Drop to 2 paid bricks, confirm the gift line is removed automatically.
- Confirm no "10% off" or "15% off" text remains anywhere.
- Mobile check at 380px: picker grid does not overflow the drawer.
