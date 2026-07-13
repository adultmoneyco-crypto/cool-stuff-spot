import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Suspense } from "react";
import { PRODUCTS_QUERY, storefrontApiRequest, type ShopifyProduct } from "@/lib/shopify";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader } from "@/components/SiteHeader";
import { useCartSync } from "@/hooks/useCartSync";
import logoAsset from "@/assets/adult-money-logo.jpg.asset.json";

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
      { property: "og:title", content: "Adult Money" },
      { property: "og:description", content: "Fun gadgets and random loot for young adults with disposable income." },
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
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="bg-hero border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-20 text-center">
        <img
          src={logoAsset.url}
          alt="Adult Money"
          width={220}
          height={220}
          fetchPriority="high"
          className="mx-auto mb-6 w-40 sm:w-52 h-auto rounded-xl shadow-[0_0_40px_-5px_rgba(163,230,53,0.35)]"
        />
        <h1 className="text-2xl sm:text-4xl text-primary font-pixel">
          FUN THINGS.<br />DISPOSABLE INCOME.
        </h1>
        <p className="mt-5 max-w-md mx-auto text-muted-foreground text-sm sm:text-base">
          A tiny shop of gadgets, gizmos and random finds worth blowing your paycheck on.
        </p>
        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          New drops added weekly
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
          <div key={i} className="aspect-[3/4] rounded-lg bg-card animate-pulse" />
        ))}
      </div>
    </div>
  );
}

function Products() {
  const { data: products } = useSuspenseQuery(productsQueryOptions);
  return (
    <section id="shop" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-lg sm:text-2xl text-foreground font-pixel">THE LOOT</h2>
        <span className="text-xs text-muted-foreground">{products.length} item{products.length !== 1 ? "s" : ""}</span>
      </div>
      {products.length === 0 ? (
        <div className="border-2 border-dashed border-border rounded-lg p-10 text-center text-muted-foreground">
          No products found. Add one in Shopify to see it here.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {products.map((p) => (
            <ProductCard key={p.node.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
        <span className="font-pixel text-primary text-xs">ADULT MONEY</span>
        <span>© {new Date().getFullYear()} Adult Money. Spend responsibly.</span>
      </div>
    </footer>
  );
}
