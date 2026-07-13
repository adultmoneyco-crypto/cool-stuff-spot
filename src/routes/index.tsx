import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Suspense, useMemo, useState } from "react";
import { PRODUCTS_QUERY, storefrontApiRequest, type ShopifyProduct } from "@/lib/shopify";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader } from "@/components/SiteHeader";
import { useCartSync } from "@/hooks/useCartSync";
import { Button } from "@/components/ui/button";
import { categoryFor } from "@/lib/productEmoji";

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
  head: () => ({
    meta: [
      { title: "Adult Money — Fun gadgets & random loot for grown-ups" },
      { property: "og:title", content: "Adult Money — Fun gadgets & random loot for grown-ups" },
      { property: "og:description", content: "Adult Money is a curated drop of fun gadgets, gizmos and random stuff for young adults with disposable income. New finds, weekly." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  useCartSync();
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Suspense fallback={<ProductsLoading />}>
          <Products />
        </Suspense>
        <Drops />
        <About />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="border-b-2 border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block font-pixel text-[10px] bg-primary text-primary-foreground border-2 border-border px-3 py-1.5 rounded shadow-hard">
            NEW DROP · WEEKLY
          </span>
          <h1 className="mt-6 font-pixel text-3xl sm:text-5xl leading-tight">
            Fun stuff<br />to spend<br />
            <span className="text-primary">adult money</span><br />on.
          </h1>
          <p className="mt-6 max-w-md text-muted-foreground text-sm sm:text-base leading-relaxed">
            Curated gadgets, weird gear, and pocket-sized treats for young adults with a paycheck and no impulse control. Free shipping over $50.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="coin" size="lg" className="font-pixel text-[11px]">
              <a href="#shop">Shop the drop</a>
            </Button>
            <Button asChild variant="pixel" size="lg" className="font-pixel text-[11px]">
              <a href="#about">How it works</a>
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
            <span aria-hidden className="text-primary tracking-widest">★★★★★</span>
            <span>2,100+ reviews</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Ships worldwide</span>
          </div>
        </div>
        <div className="relative flex justify-center md:justify-end">
          <div className="relative w-64 sm:w-80 aspect-square bg-tile border-2 border-border rounded-lg shadow-hard flex items-center justify-center">
            <div className="font-pixel text-primary text-3xl sm:text-5xl leading-none text-center">
              ADULT<br />MONEY
            </div>
            <span className="absolute -bottom-4 -right-3 rotate-6 font-pixel text-[10px] bg-background border-2 border-border px-3 py-1.5 rounded shadow-hard">
              treat yourself ✦
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductsLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] rounded-lg bg-card border-2 border-border animate-pulse" />
        ))}
      </div>
    </div>
  );
}

const CATEGORIES = ["All", "Desk", "Toys", "Kitchen", "Bar", "Sound", "Snacks", "Fun"];

function Products() {
  const { data: products } = useSuspenseQuery(productsQueryOptions);
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return products;
    return products.filter((p) => categoryFor(p.node.title, undefined, undefined) === active);
  }, [products, active]);

  return (
    <>
      <div id="shop" className="border-y-2 border-border bg-primary/25">
        <div className="mx-auto max-w-6xl px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`font-pixel text-[10px] px-3 py-1.5 border-2 border-border rounded shrink-0 transition-colors ${
                active === c ? "bg-background shadow-hard" : "bg-transparent hover:bg-background/60"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-pixel text-lg sm:text-2xl">Things worth existing.</h2>
          <span className="text-xs text-muted-foreground">{filtered.length} item{filtered.length !== 1 ? "s" : ""}</span>
        </div>
        {filtered.length === 0 ? (
          <div className="border-2 border-dashed border-border rounded-lg p-10 text-center text-muted-foreground">
            Nothing here yet. Try another category.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {filtered.map((p) => (
              <ProductCard key={p.node.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function Drops() {
  return (
    <section id="drops" className="border-t-2 border-border bg-primary/15">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16 grid sm:grid-cols-3 gap-6">
        {[
          { tag: "This week", title: "Desk toys", copy: "Fidgets, clackers, and things to spin during meetings." },
          { tag: "Next drop", title: "Kitchen weirdness", copy: "Gadgets you didn't know you needed. Now you do." },
          { tag: "Coming soon", title: "Mystery boxes", copy: "We pick, you pay, everyone smiles." },
        ].map((d) => (
          <div key={d.title} className="bg-background border-2 border-border rounded-lg p-5 shadow-hard">
            <span className="font-pixel text-[9px] bg-primary text-primary-foreground border-2 border-border px-2 py-1 rounded">
              {d.tag}
            </span>
            <h3 className="mt-4 font-pixel text-sm">{d.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t-2 border-border">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:py-20 text-center">
        <h2 className="font-pixel text-xl sm:text-3xl">How it works</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          We hunt weird, delightful things. You spend your first grown-up paycheck on them.
          New drops every week, real Shopify checkout, ships worldwide.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-2 border-border mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
        <span className="font-pixel text-foreground text-xs">ADULT MONEY</span>
        <span>© {new Date().getFullYear()} Adult Money. Spend responsibly.</span>
      </div>
    </footer>
  );
}
