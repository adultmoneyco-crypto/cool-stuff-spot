# Reposition the DIY Bricks bundle discount tracker + remove the gimmicky countdown

## Goal
The bundle discount tracker is buried and barely visible. Move it to a prominent spot near the buy decision point on the product page and near the top of the collection page. Also remove the "Deal ends in" countdown / low-stock urgency block entirely from the product page (gimmicky).

## Scope
- `src/routes/product.$handle.tsx` (product page)
- `src/routes/diy-bricks.tsx` (collection page)
- No changes to cart drawer, checkout, cart logic, theme, or other products.

## Changes

### 1. Product page (`src/routes/product.$handle.tsx`)
**Remove the countdown/urgency block** (the `⏳ Deal ends in HH:MM:SS` + `Only N left in stock` card and its progress bar, ~lines 241-250).
- Delete the `useCountdown` hook (lines 96-109) and its call (line 134).
- Delete the `stock` variable (line 133) and remove the `stockLeft` import from `@/lib/urgency` (keep `discountPct` — it still drives the SAVE % tag).
- This removes the gimmicky ticking timer and fake low-stock. The SAVE % price tag and INR price block stay.

**Move the DIY Bricks tracker up, directly above the Buy it now button.**
- Remove the current tracker placement (line 300, after trust badges).
- Insert it right before the buy-button block (currently line 272), gated the same way: `{microBrickKeyForHandle(handle) && <DiyBrickDiscountTracker className="mt-4" />}`. It sits between the variant selector (if any) and the Buy it now / Add to cart buttons, so it frames the CTA at the decision point.

New right-column order on the product page:
1. Title + subtitle
2. Price block (₹549, ₹799 struck, SAVE 31%)
3. Variant selector (if any)
4. **DIY Bricks bundle discount tracker** (micro bricks only)
5. Buy it now / Add to cart buttons
6. Trust badge row
7. Highlights, Why people buy it, Details, Read full description, Reviews...

### 2. Collection page (`src/routes/diy-bricks.tsx`)
Move the tracker up so it's visible without scrolling.
- Remove current placement (line 57, below the intro paragraph).
- Insert it directly under the `<h1>DIY Bricks</h1>` title (before the intro paragraph), so it reads banner -> title -> **tracker** -> intro paragraph -> product grid.

## Verification
- Confirm the product page (e.g. `/product/spider-man-web-slinger-micro-bricks`) shows the tracker right above the green Buy it now button, and that the "Deal ends in" card is gone.
- Confirm the `/diy-bricks` collection page shows the tracker directly under the title.
- Confirm the SAVE % tag and price block still render correctly.
- Mobile check at ~380px: tracker does not overflow, buy bar still sticky.
