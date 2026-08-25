# DIY Bricks Bundle Discount Banner on Homepage

## Current homepage flow (from `src/routes/index.tsx`)

```
SiteHeader  (marquee + nav)
├─ Hero          (headline, "Shop now" CTA, product carousel)
├─ DiyBricks     (section: 4 product tiles + "View all" tile -> /diy-bricks)
├─ Products      ("Shop everything" full grid)
├─ GuaranteeBand (3-up trust band)
├─ ReviewsGrid   ("What people say")
├─ About         ("How it works")
└─ Footer
```

## Where the banner goes and why

**Placement: a dedicated promo strip inserted between the Hero and the DiyBricks section.**

Alternatives considered and rejected:
- Strip at the very top (above hero / under marquee): competes with the hero's own "Shop now" CTA and headline. The hero is the strongest conversion asset and should not share that slot.
- Inside the DiyBricks section header: already has a heading + intro copy; a discount ribbon there crowds it and is less prominent.
- Between Products / GuaranteeBand / Reviews: too far down. Anyone who bounces after the hero never sees it.

Why between Hero and DiyBricks is the right spot:
- It sits high on the page, so it catches attention before a visitor scrolls past.
- It is contextually adjacent to the DIY Bricks tiles that appear immediately below, so the discount primes the four product previews the user sees next. The "View all" tile already links to `/diy-bricks`; the banner reinforces the same destination with the saving reason.
- It does not disrupt the hero's CTA, and it does not compete with the "Shop everything" grid below.

## What to build

A new `DiyBricksPromoBanner` component (inline in `src/routes/index.tsx` or a small new file under `src/components/`) rendered right after `</Hero>` and before `<DiyBricks />` (both already wrapped in `Suspense`).

Banner content:
- Headline: "Buy More, Save More on DIY Bricks"
- Subtext: "up to 15% off, auto-applied at checkout"
- Whole banner links to `/diy-bricks`.

Styling (matches existing brand language in `src/styles.css` and other sections):
- `bg-primary text-primary-foreground` with `border border-border rounded-[18px]` and `shadow-hard-lg`, the same hard-shadow + rounded-border treatment as the GuaranteeBand and Hero carousel frame.
- `font-mono` uppercase tracking for the headline (matches the marquee and section chips).
- Responsive: single line of copy that wraps cleanly on 380px mobile; max-w-6xl container, px-5 sm:px-6, py-5 sm:py-6.
- A small arrow or "View all →" affordance on the right to signal it is clickable.

Behavior:
- Pure presentational. No cart logic, no new data fetch. Reuses the existing `/diy-bricks` route (already created).
- Loads with the page (no Suspense boundary needed, since it has no data dependency). This keeps it render-blocking above the fold without slowing the hero LCP image.

## Out of scope
- No changes to the hero, the DiyBricks preview section, the product grid, or any other section.
- No changes to the `/diy-bricks` collection page or product pages (the tracker is already there).
- No new tiers; the banner is display-only text, the real discount is applied at Shopify checkout via the Kite rule.

## Verification
- Check the homepage at 380px mobile width: banner wraps cleanly, is fully visible, and tapping/clicking it navigates to `/diy-bricks`.
- Confirm hero CTA and LCP image still render above the fold on a 731px viewport.
