import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Suspense, useEffect, useState } from "react";
import { PRODUCTS_QUERY, storefrontApiRequest, shopifyImg, shopifySrcSet, type ShopifyProduct } from "@/lib/shopify";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader } from "@/components/SiteHeader";
import { ReviewsGrid } from "@/components/ReviewsGrid";
import { REVIEW_STATS } from "@/lib/reviews";
import { useCartSync } from "@/hooks/useCartSync";
import logoAsset from "@/assets/logo-mark.png.asset.json";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { MessagesSquare, Truck, ShieldCheck } from "lucide-react";
import { DiyBricksSection } from "@/components/DiyBricksGrid";
import eventPosterAsset from "@/assets/AM_Event.webp.asset.json";

const productsQueryOptions = queryOptions({
  queryKey: ["products"],
  queryFn: async () => {
    const data = await storefrontApiRequest(PRODUCTS_QUERY, { first: 24 });
    return (data?.data?.products?.edges ?? []) as ShopifyProduct[];
  },
  staleTime: 60_000,
});

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQueryOptions),
  head: ({ loaderData }) => {
    const firstImg = loaderData?.[0]?.node?.images?.edges?.[0]?.node?.url;
    const preloadUrl = shopifyImg(firstImg, { width: 900 });
    return {
    meta: [
      { title: "Adult Money · Fun gadgets and random loot for grown-ups" },
      { name: "description", content: "A small, hand-picked shop of fun gadgets and pocket-sized treats. Dispatched in 24 hours, shipped across India." },
      { property: "og:title", content: "Adult Money · Fun gadgets and random loot for grown-ups" },
      { property: "og:description", content: "A small, hand-picked shop of fun gadgets and pocket-sized treats. Dispatched in 24 hours, shipped across India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      ...(preloadUrl
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ? [({ rel: "preload", as: "image", href: preloadUrl, fetchpriority: "high" } as any)]
        : []),
    ],
    };
  },
  component: Home,
});

function DiyBricksPromoBanner() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-6">
      <Link
        to="/diy-bricks"
        className="group flex items-center justify-between gap-4 flex-wrap bg-primary text-primary-foreground border border-border rounded-[18px] shadow-hard-lg px-5 sm:px-7 py-4 sm:py-5 hover:brightness-95 transition"
      >
        <span className="font-mono text-[13px] sm:text-[15px] font-bold uppercase tracking-[0.5px] sm:tracking-[1px] leading-tight">
          Buy 3 DIY Bricks, get 1 free
          <span className="block sm:inline sm:ml-2 font-normal opacity-90 normal-case tracking-normal">
            pick your free brick in the cart
          </span>
        </span>
        <span className="font-mono text-[12px] sm:text-[13px] font-bold whitespace-nowrap">
          View all →
        </span>
      </Link>
    </section>
  );
}

function EventPromoBanner() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-6 pb-10 sm:pb-14">
      <a
        href="https://www.skillboxes.com/events/everything-chatpate-sbcoensn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View the sold-out Everything Chatpate event"
        className="group grid overflow-hidden border border-border bg-secondary shadow-hard-lg transition hover:-translate-y-0.5 sm:grid-cols-[minmax(240px,0.72fr)_minmax(0,1.28fr)]"
      >
        <div className="min-w-0 bg-foreground">
          <img
            src={eventPosterAsset.url}
            alt="Everything Chatpate event poster"
            loading="lazy"
            decoding="async"
            className="mx-auto block aspect-[502/628] h-auto w-full max-w-[520px] object-contain sm:h-full sm:max-w-none"
          />
        </div>
        <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8 lg:p-10">
          <span className="w-fit border border-border bg-destructive px-3 py-1.5 font-mono text-[12px] font-bold uppercase text-destructive-foreground shadow-hard-sm">
            Sold out
          </span>
          <h2 className="mt-5 text-[30px] font-bold leading-tight sm:text-[38px]">
            Everything Chatpate
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
            Full Siyappa&apos;s Musical Masala meets The Abstract Room&apos;s Pop Culture Game Show.
          </p>
          <dl className="mt-6 grid gap-3 font-mono text-[13px] font-bold sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Date</dt>
              <dd className="mt-1">5 September 2026</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Location</dt>
              <dd className="mt-1">Kakapo, Delhi</dd>
            </div>
          </dl>
          <span className="mt-7 inline-flex w-fit items-center border border-border bg-primary px-5 py-3 font-bold shadow-hard-sm transition group-hover:brightness-95">
            View event →
          </span>
        </div>
      </a>
    </section>
  );
}

function Home() {
  useCartSync();
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<HeroFallback />}>
          <Hero />
        </Suspense>
        <EventPromoBanner />
        <DiyBricksPromoBanner />
        <Suspense fallback={<ProductsLoading />}>
          <DiyBricks />
        </Suspense>
        <Suspense fallback={<ProductsLoading />}>
          <Products />
        </Suspense>
        <GuaranteeBand />
        <ReviewsGrid />
        <About />
      </main>
      <Footer />
    </div>
  );
}

function HeroFallback() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-10 sm:py-14 grid md:grid-cols-[1.05fr_0.95fr] gap-10 md:gap-12 items-center">
        <div />
        <div className="aspect-square rounded-[18px] bg-secondary border border-border" />
      </div>
    </section>
  );
}

function HeroCarousel({ products }: { products: ShopifyProduct[] }) {
  const slides = products
    .map((p) => {
      const img = p.node.images.edges[0]?.node;
      return img ? { img, handle: p.node.handle, title: p.node.title } : null;
    })
    .filter((s): s is { img: { url: string; altText: string | null }; handle: string; title: string } => !!s)
    .slice(0, 8);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 3200, stopOnInteraction: false, stopOnMouseEnter: true })],
  );
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    if (!emblaApi) return;
    const on = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", on);
    on();
    return () => { emblaApi.off("select", on); };
  }, [emblaApi]);

  if (slides.length === 0) {
    return (
      <div className="border border-border rounded-[18px] bg-secondary shadow-hard-lg overflow-hidden aspect-square flex items-center justify-center p-6">
        <img src={logoAsset.url} alt="Adult Money" className="w-full h-full object-contain" />
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="border border-border rounded-[18px] bg-secondary shadow-hard-lg overflow-hidden aspect-square">
        <div ref={emblaRef} className="h-full overflow-hidden">
          <div className="flex h-full">
            {slides.map((s, i) => (
              <Link
                key={i}
                to="/product/$handle"
                params={{ handle: s.handle }}
                aria-label={s.title}
                className="min-w-0 flex-[0_0_100%] h-full block"
              >
                <img
                  src={shopifyImg(s.img.url, { width: 900 })}
                  srcSet={shopifySrcSet(s.img.url, [600, 900, 1200])}
                  sizes="(min-width: 768px) 480px, 100vw"
                  alt={s.img.altText ?? s.title}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding={i === 0 ? "sync" : "async"}
                  className="w-full h-full object-cover"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-background/80 backdrop-blur border border-border rounded-full px-2 py-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${selected === i ? "w-5 bg-primary-deep" : "w-1.5 bg-border"}`}
          />
        ))}
      </div>
      <span className="absolute -bottom-3.5 right-5 -rotate-3 font-mono text-[12px] font-bold bg-background border border-border rounded-lg px-3 py-1.5 shadow-hard-sm">
        treat yourself ·
      </span>
    </div>
  );
}

function Hero() {
  const { data: products } = useSuspenseQuery(productsQueryOptions);
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-10 sm:py-14 grid md:grid-cols-[1.05fr_0.95fr] gap-10 md:gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[12px] font-bold tracking-[1px] sm:tracking-[1.5px] bg-primary text-primary-foreground border border-border rounded-full px-2.5 py-1 sm:px-3.5 sm:py-1.5 whitespace-nowrap">
            FREE SHIPPING · HAND-PICKED · SHIPS IN 24H
          </span>
          <h1 className="mt-5 text-[clamp(40px,6vw,68px)] font-bold leading-[1.02] -tracking-[1.5px]">
            Fun stuff to spend<br />
            <span className="text-primary-deep">adult money</span> on.
          </h1>
          <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-muted-foreground">
            A short list of gadgets and pocket-sized treats we actually use ourselves. Ordered before 4pm, it ships the same day, anywhere in India.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <a
              href="#shop"
              className="cursor-pointer font-bold text-base bg-primary text-primary-foreground border border-border rounded-xl px-7 py-[15px] shadow-hard-sm hover:brightness-95 active:translate-x-[1px] active:translate-y-[1px] transition"
            >
              Shop now
            </a>
          </div>
          <div className="mt-6 flex items-center gap-5 flex-wrap">
            <div className="flex items-center gap-2">
              <span aria-hidden className="text-primary-deep tracking-widest text-base">★★★★★</span>
              <span className="text-sm font-semibold">
                {REVIEW_STATS.average} · {REVIEW_STATS.count} reviews
              </span>
            </div>
            <span className="font-mono text-[13px] text-muted-foreground">Ships across India</span>
          </div>
        </div>
        <HeroCarousel products={products} />
      </div>
    </section>
  );
}


function ProductsLoading() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-6 py-12">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] rounded-2xl bg-secondary border border-border animate-pulse" />
        ))}
      </div>
    </div>
  );
}

function DiyBricks() {
  const { data: products } = useSuspenseQuery(productsQueryOptions);
  return <DiyBricksSection products={products} />;
}

function Products() {
  const { data: products } = useSuspenseQuery(productsQueryOptions);

  return (
    <>
      <section id="shop" className="mx-auto max-w-6xl px-5 sm:px-6 pt-11 pb-2">
        <h2 className="text-[30px] font-bold -tracking-[0.5px]">Shop everything</h2>
        <p className="text-[15px] text-muted-foreground mt-2">
          Everything we stock right now. Each one is in hand and ready to ship.
        </p>
      </section>
      <section className="mx-auto max-w-6xl px-5 sm:px-6 pt-6 pb-2">
        {products.length === 0 ? (
          <div className="border border-dashed border-border rounded-2xl p-10 text-center text-muted-foreground">
            No products found. Add your first product in Shopify.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {products.map((p) => (
              <ProductCard key={p.node.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function GuaranteeBand() {
  const items = [
    { Icon: MessagesSquare, title: "Real support", copy: "A small team reads every message and usually replies the same day." },
    { Icon: Truck, title: "Dispatched in 24h", copy: "Orders placed before 4pm IST leave the same day." },
    { Icon: ShieldCheck, title: "Secure checkout", copy: "UPI, cards and wallets, handled by Shopify payments." },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-6 mt-14">
      <div className="border border-border rounded-[18px] bg-secondary shadow-hard-lg p-8 sm:p-9 grid sm:grid-cols-3 gap-7 text-center">
        {items.map((it) => (
          <div key={it.title} className="flex flex-col items-center">
            <it.Icon className="w-7 h-7 text-primary-deep" aria-hidden />
            <h4 className="mt-2.5 mb-1.5 text-[17px] font-bold">{it.title}</h4>
            <p className="text-[13.5px] leading-snug text-muted-foreground">{it.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 py-14 sm:py-20 text-center">
        <h2 className="text-[28px] sm:text-[36px] font-bold -tracking-[0.5px]">How it works</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed text-[15px]">
          We find small, odd, genuinely fun things, order a batch, and keep the ones that hold up.
          Payment runs through Shopify, and orders ship from India.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-secondary mt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-9 flex flex-wrap gap-4 items-center justify-between">
        <img src={logoAsset.url} alt="Adult Money" className="h-9 w-auto border border-border rounded-[10px]" />
        <p className="text-[13px] text-muted-foreground m-0">
          © {new Date().getFullYear()} Adult Money · Ships across India.
        </p>
      </div>
    </footer>
  );
}
