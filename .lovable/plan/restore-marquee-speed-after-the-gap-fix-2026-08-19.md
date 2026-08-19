# Restore marquee speed after the gap fix

## Why it got faster
The gap fix repeated the items 8 times (was 2), making the track ~4× wider. The animation still runs `translateX(0 → -50%)` over the same **22s**, so each -50% now covers 4 sets (~2800px) instead of 1 set (~700px). Pixels-per-second went up ~4×, which is why it feels too fast. The duration was never changed; the distance did.

## Fix
In `src/styles.css`, scale the animation duration by the same factor so the perceived speed matches the original (~32px/s):
- Change `.marquee-track` animation duration from `22s` to **88s** (`marquee 88s linear infinite`).
- Everything else (keyframes, -50%, reduced-motion guard) stays the same. No markup changes.

## Files touched
- `src/styles.css` — one value change in the `.marquee-track` rule.

## Not changing
- Number of repetitions (keeps the desktop gap fixed), item order, or any other behavior.
