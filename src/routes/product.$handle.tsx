import { createFileRoute, Link, useRouter, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Suspense, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Loader2, Plus, Zap } from "lucide-react";
import { PRODUCT_BY_HANDLE_QUERY, createShopifyCart, storefrontApiRequest, shopifyImg, shopifySrcSet } from "@/lib/shopify";
import { stockLeft, discountPct } from "@/lib/urgency";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useCartStore } from "@/stores/cartStore";
import { useCartSync } from "@/hooks/useCartSync";
import { formatINR } from "@/lib/price";
import logoAsset from "@/assets/logo-mark.png.asset.json";
import { getReviewsForHandle, productKeyForHandle, statsFor } from "@/lib/reviews";
import { PRODUCT_CONTENT, autoHighlights } from "@/lib/productHighlights";
import { HighlightIcon } from "@/components/HighlightIcon";
import { ReviewCard, Stars } from "@/components/ReviewsGrid";
import { useReviewPhotos, allocatePhotos } from "@/hooks/useReviewPhotos";
import { DiyBrickDiscountTracker } from "@/components/DiyBrickDiscountTracker";
import { microBrickKeyForHandle } from "@/lib/microBricks";

const productQueryOptions = (handle: string) =>
  queryOptions({
    queryKey: ["product", handle],
    queryFn: async () => {
      const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
      const product = data?.data?.product;
      if (!product) throw notFound();
      return product;
    },
    staleTime: 60_000,
  });

export const Route = createFileRoute("/product/$handle")({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(productQueryOptions(params.handle)),
  head: ({ params, loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Product"} · Adult Money` },
      { name: "description", content: (loaderData?.description ?? "").slice(0, 155) || "Adult Money product" },
      { property: "og:title", content: loaderData?.title ?? "Adult Money" },
      { property: "og:type", content: "product" },
      { property: "og:url", content: `/product/${params.handle}` },
      ...(loaderData?.images?.edges?.[0]?.node?.url
        ? [{ property: "og:image", content: loaderData.images.edges[0].node.url }]
        : []),
    ],
    links: [
      { rel: "canonical", href: `/product/${params.handle}` },
      ...(loaderData?.images?.edges?.[0]?.node?.url
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ? [({ rel: "preload", as: "image", href: shopifyImg(loaderData.images.edges[0].node.url, { width: 1200 }), fetchpriority: "high" } as any)]
        : []),
    ],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Not found</h1>
        <p className="text-muted-foreground mb-6">This product doesn't exist.</p>
        <Link to="/" className="text-primary underline">Back to shop</Link>
      </div>
    </div>
  ),
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-xl font-bold mb-4">Something broke</h1>
          <Button variant="pixel" onClick={() => { router.invalidate(); reset(); }}>Try again</Button>
        </div>
      </div>
    );
  },
});

function ProductPage() {
  useCartSync();
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <Suspense fallback={<div className="p-10 text-center"><Loader2 className="animate-spin mx-auto" /></div>}>
          <ProductDetail />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function useCountdown(hours = 8) {
  const [endsAt] = useState(() => Date.now() + hours * 60 * 60 * 1000);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, endsAt - now);
  const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  const pct = Math.max(0, Math.min(100, (diff / (hours * 3600000)) * 100));
  return { label: `${h}:${m}:${s}`, pct };
}

function ProductDetail() {
  const { handle } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQueryOptions(handle));
  const variants = product.variants.edges as Array<{ node: {
    id: string; title: string; availableForSale: boolean;
    price: { amount: string; currencyCode: string };
    selectedOptions: Array<{ name: string; value: string }>;
  } }>;
  const images = product.images.edges as Array<{ node: { url: string; altText: string | null } }>;
  const [variantIndex, setVariantIndex] = useState(0);
  const [activeImg, setActiveImg] = useState(0);
  const variant = variants[variantIndex]?.node;
  const productKey = productKeyForHandle(handle);
  const content = productKey ? PRODUCT_CONTENT[productKey] : null;
  const fixedPrice = content?.fixedPrice;
  const priceNum = fixedPrice?.price ?? parseFloat(variant?.price.amount ?? product.priceRange.minVariantPrice.amount);
  const rotatingSave = useMemo(() => discountPct(product.id), [product.id]);
  const savePct = fixedPrice?.savePct ?? rotatingSave;
  const compareAt = useMemo(
    () => fixedPrice?.compareAt ?? Math.round(priceNum / (1 - savePct / 100) / 10) * 10,
    [fixedPrice, priceNum, savePct],
  );
  const stock = useMemo(() => stockLeft(product.id), [product.id]);
  const { label: countdown, pct } = useCountdown(8);
  const reviews = useMemo(() => getReviewsForHandle(handle), [handle]);
  const reviewStats = useMemo(() => statsFor(reviews.length ? reviews : [{ rating: 5, text: "", name: "" }]), [reviews]);
  const highlights = useMemo(
    () => content?.highlights ?? autoHighlights(product.description ?? ""),
    [content, product.description],
  );
  const { data: photos } = useReviewPhotos();
  const photoByIndex = useMemo(
    () => (photos && productKey ? allocatePhotos(photos, productKey, reviews.length) : {}),
    [photos, productKey, reviews.length],
  );

  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);

  const onAdd = async () => {
    if (!variant) return;
    await addItem({
      product: { node: product },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions ?? [],
    });
  };

  const onBuyNow = async () => {
    if (!variant) return;
    const res = await createShopifyCart({ variantId: variant.id, quantity: 1 });
    if (res?.checkoutUrl) window.open(res.checkoutUrl, "_blank");
  };

  const hero = images[activeImg]?.node ?? images[0]?.node;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 sm:py-10">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to shop
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {/* Gallery */}
        <div>
          <div className="aspect-square rounded-2xl border border-border bg-secondary shadow-hard-lg overflow-hidden">
            {hero ? (
              <img
                src={shopifyImg(hero.url, { width: 1200 })}
                srcSet={shopifySrcSet(hero.url, [600, 900, 1200, 1600])}
                sizes="(min-width: 768px) 560px, 100vw"
                alt={hero.altText ?? product.title}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8">
                <img src={logoAsset.url} alt="Adult Money" className="opacity-40 max-h-full" />
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 sm:grid-cols-5 gap-2">
              {images.slice(0, 5).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`aspect-square rounded-lg overflow-hidden border ${i === activeImg ? "border-primary-deep ring-2 ring-primary-deep/40" : "border-border"}`}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={shopifyImg(img.node.url, { width: 160 })} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold tracking-[1.5px] bg-primary text-primary-foreground border border-border rounded-full px-3 py-1">
            BESTSELLER
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold -tracking-[0.5px] leading-tight">{product.title}</h1>
          {content && (
            <p className="mt-2 text-[15.5px] leading-relaxed text-muted-foreground">{content.tagline}</p>
          )}
          {reviews.length > 0 && (
            <a href="#reviews" className="mt-2.5 inline-flex items-center gap-2 hover:opacity-80">
              <Stars rating={reviewStats.average} />
              <span className="font-mono text-[13px] font-bold">
                {reviewStats.average} · {reviewStats.count} reviews
              </span>
            </a>
          )}


          <div className="mt-5 flex items-end gap-3 flex-wrap">
            <span className="font-mono text-4xl sm:text-5xl font-bold text-primary-deep leading-none">{formatINR(priceNum)}</span>
            <span className="font-mono text-lg text-muted-foreground line-through">{formatINR(compareAt)}</span>
            {savePct > 0 && (
              <span className="font-mono text-[12px] font-bold bg-primary text-primary-foreground border border-border rounded-md px-2 py-1">
                SAVE {savePct}%
              </span>
            )}
          </div>

          {/* Countdown + urgency */}
          <div className="mt-5 border border-border rounded-xl p-3.5 bg-background">
            <div className="flex items-center justify-between gap-3 text-[13px] font-mono">
              <span className="font-bold">⏳ Deal ends in {countdown}</span>
              <span className="text-destructive font-bold">Only {stock} left in stock</span>
            </div>
            <div className="mt-2 h-1.5 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>

          {variants.length > 1 && (
            <div className="mt-5">
              <p className="text-xs font-mono font-bold uppercase text-muted-foreground mb-2 tracking-wider">Variant</p>
              <div className="flex flex-wrap gap-2">
                {variants.map((v, i) => (
                  <button
                    key={v.node.id}
                    onClick={() => setVariantIndex(i)}
                    disabled={!v.node.availableForSale}
                    className={`px-3.5 py-2 rounded-lg border text-sm font-semibold transition-colors ${
                      i === variantIndex ? "border-border bg-primary text-primary-foreground" : "border-border bg-background hover:bg-muted"
                    } disabled:opacity-50 disabled:line-through`}
                  >
                    {v.node.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 space-y-2.5">
            <button
              onClick={onBuyNow}
              disabled={isLoading || !variant?.availableForSale}
              className="w-full inline-flex items-center justify-center gap-2 font-bold text-base bg-primary text-primary-foreground border border-border rounded-xl px-6 py-4 shadow-hard-sm hover:brightness-95 active:translate-x-[1px] active:translate-y-[1px] transition disabled:opacity-60"
            >
              <Zap className="w-5 h-5" /> Buy it now, express checkout
            </button>
            <button
              onClick={onAdd}
              disabled={isLoading || !variant?.availableForSale}
              className="w-full inline-flex items-center justify-center gap-2 font-bold text-base bg-background border border-border rounded-xl px-6 py-3.5 hover:bg-muted disabled:opacity-60"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Plus className="w-4 h-4" /> Add to cart</>}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {["Free shipping", "Verified seller", "Ships in 24h", "Secure checkout", "Quality checked", "Ships across India"].map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.5px] bg-secondary border border-border rounded-full px-2.5 py-1"
              >
                ✓ {b.toUpperCase()}
              </span>
            ))}
          </div>

          {microBrickKeyForHandle(handle) && <DiyBrickDiscountTracker className="mt-4" />}

          {highlights.length > 0 && (
            <div className="mt-7">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                Highlights
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {highlights.map((h) => (
                  <li
                    key={h.label}
                    className="flex items-start gap-2.5 border border-border rounded-xl bg-background px-3 py-2.5"
                  >
                    <HighlightIcon name={h.icon} />
                    <span className="text-[14px] font-semibold leading-snug min-w-0">{h.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {content && (
            <div className="mt-6">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                Why people buy it
              </h2>
              <ul className="space-y-1.5">
                {content.why.map((w) => (
                  <li key={w} className="flex gap-2 text-[14.5px] leading-snug text-muted-foreground">
                    <span aria-hidden className="text-primary-deep font-bold">•</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {content && (
            <div className="mt-6 border border-border rounded-xl overflow-hidden">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider bg-secondary border-b border-border px-4 py-2.5">
                Details
              </h2>
              <dl className="divide-y divide-border">
                {content.specs.map((s) => (
                  <div key={s.label} className="grid grid-cols-[96px_minmax(0,1fr)] sm:grid-cols-[130px_minmax(0,1fr)] gap-3 px-4 py-2.5">
                    <dt className="text-[12.5px] sm:text-[13px] font-mono font-bold text-muted-foreground break-words min-w-0">{s.label}</dt>
                    <dd className="text-[14px] min-w-0 break-words">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {(content?.longDescription?.length || product.description) && (
            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem value="desc" className="border border-border rounded-xl bg-background px-4">
                <AccordionTrigger className="text-left font-bold hover:no-underline">
                  Read full description
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-[14.5px] whitespace-pre-line leading-relaxed">
                  {content?.longDescription?.length ? (
                    <div className="space-y-3">
                      {content.longDescription.map((p) => (
                        <p key={p.slice(0, 40)}>{p}</p>
                      ))}
                    </div>
                  ) : (
                    product.description
                  )}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
        </div>
      </div>

      {/* Reviews grid */}
      {reviews.length > 0 && (
        <section id="reviews" className="mt-14 scroll-mt-20">
          <div className="flex items-baseline gap-3 flex-wrap">
            <h2 className="text-2xl font-bold -tracking-[0.3px]">Reviews</h2>
            <Stars rating={reviewStats.average} />
            <span className="font-mono text-[13px] font-bold">
              {reviewStats.average} · {reviewStats.count} reviews
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {reviews.map((r, i) => (
              <ReviewCard key={i} r={r} photo={photoByIndex[i]} />
            ))}
          </div>
        </section>
      )}

      {/* 3-up guarantee band */}
      <section className="mt-12">
        <div className="border border-border rounded-[18px] bg-secondary shadow-hard-lg p-6 sm:p-8 grid sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: "🤝", title: "Real support", copy: "A small team answers every message, usually the same day." },
            { icon: "🚚", title: "Dispatched in 24h", copy: "Orders placed before 4pm IST leave the same day." },
            { icon: "🔒", title: "Secure checkout", copy: "UPI, cards and wallets, handled by Shopify payments." },
          ].map((it) => (
            <div key={it.title}>
              <div className="text-3xl">{it.icon}</div>
              <h4 className="mt-2 mb-1 text-[16px] font-bold">{it.title}</h4>
              <p className="text-[13px] leading-snug text-muted-foreground">{it.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold -tracking-[0.3px] mb-4">Questions, answered</h2>
        <Accordion type="single" collapsible className="space-y-3">
          {[
            { q: "How fast is shipping?", a: "Orders placed before 4pm IST go out the same day. Most metros get it in 2 to 3 days, the rest of India in 4 to 6 days." },
            { q: "Have a question or issue?", a: "Message us any time. A real person reads it and we sort it out quickly." },
            { q: "Is checkout secure?", a: "Yes. Checkout runs on Shopify with encrypted, PCI-compliant payments. UPI, cards and wallets are supported." },
            { q: "Do you ship outside India?", a: "Right now we ship across India only." },
          ].map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl bg-background px-4">
              <AccordionTrigger className="text-left font-bold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-[14.5px] leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Sticky mobile buy bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-border bg-background/95 backdrop-blur px-3 py-2.5 flex items-center gap-2 shadow-[0_-6px_20px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col leading-tight min-w-0 pr-1">
          <span className="font-mono font-bold text-lg text-primary-deep truncate">{formatINR(priceNum)}</span>
          <span className="font-mono text-[10px] text-muted-foreground line-through truncate">{formatINR(compareAt)}</span>
        </div>
        <button
          onClick={onAdd}
          disabled={isLoading || !variant?.availableForSale}
          aria-label="Add to cart"
          className="shrink-0 font-bold text-base bg-background border border-border rounded-xl px-4 py-3 hover:bg-muted disabled:opacity-60"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
        </button>
        <button
          onClick={onBuyNow}
          disabled={isLoading || !variant?.availableForSale}
          className="flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 font-bold text-[15px] bg-primary text-primary-foreground border border-border rounded-xl px-4 py-3 shadow-hard-sm active:translate-y-[1px] disabled:opacity-60"
        >
          <Zap className="w-4 h-4" /> Buy now
        </button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-8 flex flex-wrap gap-4 items-center justify-between">
        <img src={logoAsset.url} alt="Adult Money" className="h-9 w-auto border border-border rounded-[10px]" />
        <p className="text-[13px] text-muted-foreground m-0">
          © {new Date().getFullYear()} Adult Money · Ships across India.
        </p>
      </div>
    </footer>
  );
}
