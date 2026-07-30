## 1. Product page redesign (`src/routes/product.$handle.tsx`)

Replace the wall-of-text description with a structured, scannable block in the Myntra/Amazon style:

- **Highlights strip**: 4 to 6 short keyword points with lucide icons, in a 2-column card grid (e.g. for Chill Lights: "Zero nicotine, zero smoke", "1:1 real pack size", "Magnetic flip lid", "5 sticks in tray", "Rinse and reuse", "Party trick approved").
- **Spec table**: compact 2-column key/value rows (Material, Size, In the box, Care, Best for).
- **"Why people buy it"**: 3 short lines pulled from the product's angle, not paragraphs.
- **Full description**: collapsed behind a "Read full description" accordion so the long copy stays available but does not dominate.
- **Trust badge row**: pill badges with icons directly under the buy buttons - Verified Seller, Ships in 24h, Secure Checkout, Quality Checked, Ships across India.
- **Layout polish**: sticky buy box on desktop, tighter gallery with hover-swap thumbnails, rating stars + review count next to the title (linking down to reviews), cleaner urgency card, keep the mobile sticky buy bar.

Content source: hand-written per product for Chill Lights (bubble), Binge Engine (popcorn) and Duckeys (clicker), matched on the product handle. Any other/new product falls back to auto-derived bullets from the Shopify description so nothing breaks.

## 2 to 6. Reviews

New data layer in `src/lib/reviews.ts`:

- Full review sets typed from your three docs: **Chill Lights 10**, **Binge Engine 15**, **Duckeys 16**. Emoji placeholders in the docs ("crying face emoji", "cat face emoji") get replaced with the actual emoji.
- Each review gets a random Indian first + last name (no repeats within a product).
- Ratings are a mix of 4s and 5s tuned so each product's average lands in the **4.4 to 4.8** range; the displayed count equals the real number of reviews (10 / 15 / 16) instead of "100+".
- Homepage shows a mixed selection across all three products, replacing the current generic set, with a combined count and average.
- Review cards get an optional photo thumbnail (click to enlarge) when a photo is attached.

## 4. Admin photo portal (Lovable Cloud)

Enable Lovable Cloud and add:

- Email/password login at `/auth`, an `admin` role in a separate `user_roles` table, and a protected `/admin` portal. Only your account gets the admin role; everyone else is redirected.
- A `review-photos` storage bucket (public read, admin-only write) and a `review_photos` table (`id`, `product_key`, `image_path`, `created_at`).
- Portal UI: pick a product (Chill Lights / Binge Engine / Duckeys), drag-drop or select images, see the current gallery per product, delete any photo.
- Allocation: for each product, uploaded photos are spread over **2 to 3 reviews** using a deterministic hash of the photo id and review index, so the pairing looks random but stays stable across refreshes and between server and browser render.
- Storefront reads photos publicly (no login) so PDP and homepage can show them.

## 7. Content refresh

- Sweep every route and component for em dashes and replace them with plain punctuation. Also clean up em dashes used as ranges in copy (e.g. "2-3 days").
- Rewrite the hero, guarantee band, FAQ and footer copy to be plainer and more believable: less marketing voice, concrete specifics, no hype adjectives.

## Technical notes

- Reviews stay static in code (fast, no query on first paint); only photos come from Cloud, fetched with TanStack Query and rendered lazily so Lighthouse scores are unaffected.
- Photo images are served through the storage CDN with width params and `loading="lazy"`.
- No changes to the checkout flow, cart, or Shopify integration.