# Fix desktop marquee gap

## Root cause
The `.marquee-track` renders the 5 trust items twice (two identical halves) and animates `translateX(0 → -50%)`. A seamless loop requires **one half to be at least as wide as the viewport**. On mobile (~375px) one half (~700px) exceeds the viewport, so it loops seamlessly. On desktop (1280px+) one half is narrower than the viewport, so after "✓ SECURE CHECKOUT" a blank gap appears before the animation resets and "✓ FREE SHIPPING" re-enters — exactly what you're seeing.

## Fix
In `src/components/SiteHeader.tsx`, repeat the marquee items enough times that a single half always exceeds the widest expected viewport:
- Render the items **8 times** (two identical halves of 4 sets each). Four sets ≈ 2800px, comfortably wider than any desktop viewport, so the track is always filled and the `-50%` reset is invisible.
- Keep the existing `@keyframes marquee` / `.marquee-track` CSS in `src/styles.css` unchanged (translateX -50% is correct once the two halves are identical and wide enough).

## Files touched
- `src/components/SiteHeader.tsx` — change the `sequence` in `MarqueeBar` from `[...ITEMS, ...ITEMS]` to repeating the items 8 times (two identical 4-set halves).

## Not changing
- Marquee CSS, item order, mobile behavior, or anything else.
