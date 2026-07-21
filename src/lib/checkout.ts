/** Navigate the top-level window to the Shopify checkout URL.
 *  Guarantees checkout is never loaded inside an iframe (Lovable preview,
 *  embeds, etc.), which is required for Shopify's cart session to survive. */
export function goToCheckout(url: string) {
  if (!url) return;
  try {
    if (window.top && window.top !== window.self) {
      window.top.location.href = url;
      return;
    }
  } catch {
    // cross-origin top — fall through
  }
  try {
    const w = window.open(url, "_top");
    if (w) return;
  } catch {
    // fall through
  }
  window.location.href = url;
}