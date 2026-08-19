# Starry Night DIY: reviews, structured description, page polish

## What you get

- The Starry Night diamond painting kit becomes a fully covered product: its own 12 real reviews, a scannable point-based description, trust badges, and the same page structure as the other three products.
- Every product page shows a review count that matches how many reviews actually exist for it, with a star average that sits between 4.4 and 4.8.
- All reviewers use natural Indian names, matching the tone already used across the site.
- The product page layout gets a polish pass so the buy box, highlights, specs, badges and reviews read cleanly on mobile first.

## Starry Night content

New review set (12 reviews, from the text you supplied, unchanged in voice) attributed to Indian names such as Ananya Deshmukh, Rohan Pillai, Meera Nair, Aditya Verma, Sneha Kulkarni, Farhan Ali, Ritu Chauhan, Karthik Iyer, Isha Bhatt, Naveen Reddy, Anjali Sinha, Zoya Khan. Ratings are a mix of 4s and 5s tuned so the average lands in the 4.4 to 4.8 band.

Structured description in the same shape as the other products:

- Tagline: one line on what it is
- Highlights grid with icons: frame included, everything in the box, no experience needed, pause and resume anytime, sparkly finish, good date night or gift
- Spec table: canvas size, drill type, what is in the box, time to finish, best for
- Why-you-will-like-it points

## Product page refresh

- Tighter above-the-fold buy box: title, star average with real count, price with discount, urgency, Buy now plus Add to cart
- Trust badge row (quality checked, reliable support, secure checkout, dispatched in 24h) placed directly under the buttons
- Highlights grid promoted above the long text, spec table as a clean two-column list, FAQ accordion below
- Reviews section uses the product's own reviews and its own count
- Mobile spacing, tap targets and the sticky bottom bar tidied

## Technical notes

- `src/lib/reviews.ts`: add `starry-night` to `ProductKey`, `PRODUCT_KEYS`, `REVIEWS_BY_PRODUCT`, and handle matching (matches handles containing starry, diamond, or painting). Homepage mix picks up two Starry Night reviews. Per-product count and average already derive from the arrays via `statsFor`, so counts stay authentic automatically.
- `src/lib/productHighlights.ts`: add a `starry-night` entry to `PRODUCT_CONTENT` with tagline, highlights, specs, why. Reuse existing icon names and add any new ones to `HighlightIcon` plus `HighlightIcon.tsx`.
- `src/routes/product.$handle.tsx`: layout and badge refinements only, no checkout logic changes.
- Admin photo upload keeps working for the new product since it is keyed off `PRODUCT_KEYS`.
