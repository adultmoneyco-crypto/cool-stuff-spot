# Fix hero pill overflow on mobile

## Problem
On mobile (393px), the hero pill `FREE SHIPPING · HAND-PICKED · SHIPS IN 24H` wraps onto a second line because the font (`text-[12px]`) and padding (`px-3.5 py-1.5`) are too large for the narrow viewport.

## Fix
Keep all three items in one pill, but make it smaller and tighter on mobile so it stays on a single line. Desktop stays unchanged.

In `src/routes/index.tsx` (lines 163-165), update the pill's className with responsive values:

- Font size: `text-[10px]` on mobile, `sm:text-[12px]` on desktop.
- Padding: `px-2.5 py-1` on mobile, `sm:px-3.5 sm:py-1.5` on desktop.
- Tracking: tighten letter-spacing on mobile (`tracking-[1px] sm:tracking-[1.5px]`) so the shorter text still reads well.
- Add `whitespace-nowrap` to guarantee no wrap regardless of viewport.

Result: one continuous pill at all breakpoints, no second line on mobile.

## Verification
- Check the homepage on a 393px mobile viewport (Playwright) to confirm the pill renders on a single line.
- Confirm desktop (1280px) still shows the full pill unchanged.
