# Fix: Free gift picker not scrollable in cart drawer on mobile

## Root cause
In `src/components/CartDrawer.tsx`, the drawer body splits into:
- a scrollable area (`flex-1 overflow-y-auto`) containing only the paid cart items
- a fixed footer (`flex-shrink-0`) containing the `FreeGiftPicker`, subtotal, and Cash Out button

When 3+ DIY Bricks are in the cart, the picker renders an 8-tile grid (2-col on mobile, ~700px+ tall). That grid lives in the non-scrolling footer, so the footer grows past the screen height and the subtotal and checkout button are pushed off-screen with no way to reach them.

## Fix (presentation only, no logic changes)
1. **CartDrawer.tsx**: Move `<FreeGiftPicker />` from the fixed footer into the scrollable area, rendered after the paid items list. The whole content (items + picker) then scrolls together.
2. Keep subtotal, the offers note, and the Cash Out button in the fixed footer so checkout is always visible.
3. On desktop (`sm:`), the picker grid is already 4 columns and short, so no visual regression.

## Verification
- Playwright at mobile viewport (393x835): add 3 DIY Bricks, open the cart drawer, confirm the picker is fully reachable by scrolling and the subtotal + Cash Out button stay pinned and tappable.
