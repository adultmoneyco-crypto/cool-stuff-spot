## Goal
Bring back the previous font weights so the type looks like before, while keeping the non-blocking font loading so Lighthouse doesn't regress.

## Change
Edit `src/routes/__root.tsx` only — update the Google Fonts `<link>` URL to request the full weight set again:

- Space Grotesk: 400, 500, 600, 700
- Space Mono: 400, 700
- Pixelify Sans: 400, 700

Keep the existing non-blocking pattern intact (`rel="stylesheet"` with `media="print"` + `onLoad="this.media='all'"`, plus the `<noscript>` fallback and the `fonts.googleapis.com` / `fonts.gstatic.com` preconnects).

No other files change. No component, styles.css, or design-token edits.

## Why this works
The visible font difference came from dropping 400/600 weights — text that was 400 fell back to 500, and 600 fell back to 700, making everything look heavier/off. Restoring the weights on the same async link tag returns the original appearance without making the stylesheet render-blocking again.

## Verification
- Reload the home page and PDP; headings and body text should match the earlier look.
- Lighthouse Performance should stay in the same range (fonts still load non-blocking).