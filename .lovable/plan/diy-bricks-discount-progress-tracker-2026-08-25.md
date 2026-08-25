# DIY Bricks discount progress tracker

A visual-only tracker showing how close the customer is to the bulk discount tiers on DIY Bricks. Real pricing stays untouched; the actual discount keeps coming from the Kite rule at Shopify checkout.

## Tiers (hardcoded, mirror Kite)

- 2 DIY Bricks in cart = 10% off
- 3 or more DIY Bricks in cart = 15% off

All tier numbers live in one place so a Kite change is a one line edit.

## Where it appears

1. DIY Bricks collection page (`/diy-bricks`) and all eight DIY Bricks product pages: always visible, even with an empty cart. Empty state reads like "Add 2 DIY Bricks to unlock 10% off".
2. Cart drawer: only when the cart holds at least one DIY Bricks item. Zero DIY Bricks in cart means the tracker is not rendered at all.

## What it shows

- A progress bar filling toward the next tier.
- The two tier markers (2 items = 10%, 3 items = 15%).
- A message that changes with the count:
  - 0 or 1 item: "Add 1 more DIY Brick to unlock 10% off"
  - 2 items: "You have unlocked 10% off. Add 1 more DIY Brick to unlock 15% off"
  - 3 or more: "You have unlocked 15% off"
- A small note that the discount applies automatically at checkout.

Voice stays in line with the rest of the site: short sentences, no exclamation marks, no em dashes, no emoji.

## Live updating

The counter reads directly from the existing cart store, so pressing plus or minus in the drawer, removing a line, or adding another brick updates the bar and message immediately, with no reload and no need to close and reopen the drawer. The product page and collection page trackers update the same way as soon as an item is added.

## Technical notes

- New `src/components/DiyBrickDiscountTracker.tsx` plus a small `DIY_BRICK_TIERS` constant exported from `src/lib/microBricks.ts`.
- Quantity is derived with a Zustand selector over `items`, summing `quantity` for lines whose `product.node.handle` is in `MICRO_BRICK_HANDLES`, which is the same list already driving the collection page. Selector subscription is what gives instant re-render.
- Mounted in `src/routes/diy-bricks.tsx` (under the intro copy), in `src/routes/product.$handle.tsx` for handles matched by `microBrickKeyForHandle` (below the trust badge row), and in `src/components/CartDrawer.tsx` above the totals, gated on count greater than zero.
- Styling reuses existing border, shadow-hard and primary tokens. No theme, cart logic, or checkout changes.
