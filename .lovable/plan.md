# DIY Bricks collection and eight Micro Bricks product pages

Add a DIY Bricks collection page, a collection section on the homepage, and rewrite the eight Micro Bricks product pages using the copy and reviews from your document. Nothing changes for Binge Engine, Chill Lights, Duckeys or Starry Night, and no changes to theme, navigation, cart or checkout.

## The eight products

Spider-Man | Web Slinger, Venom | Symbiote, Batman | Night Shift, SpongeBob | Square Guy, Luffy | Straw Hat, Pikachu | Pocket Volt, Minion | Goggle Guy, Goku | Orange Gi.

## Product page content

Each of the eight pages keeps the exact Binge Engine layout and section order that already exists: title, one line subtitle, price block, trust badges, six highlight tiles in two columns, three "why people buy it" bullets, the Details table, the collapsed "Read full description" tab, then reviews.

Content taken verbatim from your document:

- Subtitle under the title, stating assembled height in centimetres.
- Six highlights, each with a matching icon.
- Three "why people buy it" bullets.
- Details table with Assembled size as the first row.
- Four to five paragraphs inside the collapsed description tab (replacing the current Shopify description text on these eight pages only).
- The reviews for each product, kept lowercase and short exactly as written, with mixed 4 and 5 star ratings, Indian names and a verified tick.

Price block on these eight pages is fixed: ₹549 current, ₹799 struck through, SAVE 31% tag. Other products keep the existing rotating discount. The countdown and low stock strip stay as they are today.

No em dashes or en dashes anywhere in the new copy. Existing image galleries, image order and alt text are untouched.

## Collection page

New page at `/diy-bricks`:

- Your uploaded banner image at the top, served from the CDN, with the collection name DIY Bricks and a short intro line.
- Grid of the eight products using the existing product card, so pricing, badges and add to cart behave exactly as on the homepage.
- Its own page title and description for search and sharing.
- A link to it in the header nav.

## Homepage

A DIY Bricks section on the homepage showing the collection banner and the eight products, with a "See the full collection" link to `/diy-bricks`. Existing homepage sections stay in place.

## Mobile check

After the build I will load all eight pages at 380px wide in a browser and confirm the Details table does not overflow horizontally and the description tab is collapsed by default.

## Technical notes

- New content lives in a `microBricks` content module and extends `PRODUCT_CONTENT` in `src/lib/productHighlights.ts`, with new product keys and handle matching added to `src/lib/reviews.ts` plus the eight review sets.
- `ProductContent` gains optional `subtitle`, `fixedPrice` (549 / 799 / 31) and `longDescription` fields; `src/routes/product.$handle.tsx` uses them when present and falls back to current behaviour otherwise, so other products are unaffected.
- Any missing highlight icons get added to `src/components/HighlightIcon.tsx` from lucide.
- Banner uploaded via the asset CDN and referenced by pointer, with a responsive `img` and lazy loading below the fold.
- Product handles are matched from the live Shopify catalogue. Shopify authentication has expired on this project, so I will need you to reconnect the store before I can confirm the exact handles for the eight products.
