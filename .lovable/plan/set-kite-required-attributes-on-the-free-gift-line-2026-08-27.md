# Set Kite-required attributes on the free-gift line

## Problem
The free-gift line is added to the Shopify cart with a single `_free_gift: true` line attribute. Kite's backend discount function does not recognize this and charges the gift line at full price. Kite requires three specific attributes on the gift line item.

## Change
All edits are in `src/lib/shopify.ts` (the only file that builds the gift line). No other file references the attribute keys; `cartStore.ts` and `FreeGiftPicker.tsx` rely on the helper's `success`/`lineId` return and the local `isGift` flag, so they need no changes.

1. Replace the `FREE_GIFT_ATTRIBUTE` constant block with three attributes:
   - `_free_product` = `true`
   - `_rule_id` = `free_gift_tier_0`
   - `_kite_promo_name` = `Buy 3 Get 1 Free!`

2. In `addGiftLineToShopifyCart`, send all three on the gift line's `attributes` array (quantity 1). These go only on this line; the normal `addLineToShopifyCart` / `createShopifyCart` paths send no attributes, so paid DIY Bricks are unaffected.

3. Update the gift-line match in the returned `lines` list to identify the gift line by the `_free_product` key (instead of `_free_gift`), so the correct `lineId` is returned even when a paid line of the same variant exists in the cart.

## Verification
- Add 3 DIY Bricks, pick a free gift in the cart drawer, and confirm the line is added with the three attributes (inspect the Storefront API response in the network tab).
- Confirm the gift shows as free at `checkout.adultmoney.co` (Kite applies 100% off).
- Confirm changing/removing the gift still updates the correct line.
- Confirm paid DIY Bricks lines carry none of these attributes.
