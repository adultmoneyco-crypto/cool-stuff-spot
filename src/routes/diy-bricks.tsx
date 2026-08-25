import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense } from "react";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { PRODUCTS_QUERY, storefrontApiRequest, type ShopifyProduct } from "@/lib/shopify";
import { SiteHeader } from "@/components/SiteHeader";
import { ProductCard } from "@/components/ProductCard";
import { DiyBricksBanner, filterDiyBricks } from "@/components/DiyBricksGrid";
import { DiyBrickDiscountTracker } from "@/components/DiyBrickDiscountTracker";
import { useCartSync } from "@/hooks/useCartSync";
import logoAsset from "@/assets/logo-mark.png.asset.json";

const productsQueryOptions = queryOptions({
  queryKey: ["products"],
  queryFn: async () => {
    const data = await storefrontApiRequest(PRODUCTS_QUERY, { first: 24 });
    return (data?.data?.products?.edges ?? []) as ShopifyProduct[];
  },
  staleTime: 60_000,
});

const TITLE = "DIY Bricks · Micro brick build kits · Adult Money";
const DESC =
  "Eight micro brick build kits at ₹549 each. Spider-Man, Venom, Batman, SpongeBob, Luffy, Pikachu, Minion and Goku, each one an evening long desk project.";

export const Route = createFileRoute("/diy-bricks")({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQueryOptions),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/diy-bricks" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/diy-bricks" }],
  }),
  component: DiyBricksPage,
});

function DiyBricksPage() {
  useCartSync();
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-5 sm:px-6 py-8 sm:py-10">
          <DiyBricksBanner priority />
          <h1 className="mt-7 text-[clamp(32px,5vw,52px)] font-bold leading-[1.05] -tracking-[1px]">
            DIY <span className="text-primary-deep">Bricks</span>
          </h1>
          <DiyBrickDiscountTracker className="mt-6 max-w-[520px]" />
          <p className="mt-4 max-w-[620px] text-[16px] leading-relaxed text-muted-foreground">
            Eight micro brick kits, 6 to 11 cm tall when built, roughly 200 to 400 bricks each. One evening,
            one instruction sheet, and something on your desk at the end of it. All ₹549.
          </p>
          <Suspense fallback={<GridSkeleton />}>
            <Grid />
          </Suspense>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="aspect-[3/4] rounded-2xl bg-secondary border border-border animate-pulse" />
      ))}
    </div>
  );
}

function Grid() {
  const { data: products } = useSuspenseQuery(productsQueryOptions);
  const items = filterDiyBricks(products);
  if (items.length === 0) {
    return (
      <div className="mt-8 border border-dashed border-border rounded-2xl p-10 text-center text-muted-foreground">
        No products found in this collection yet.
      </div>
    );
  }
  return (
    <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {items.map((p) => (
        <ProductCard key={p.node.id} product={p} />
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-secondary mt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-9 flex flex-wrap gap-4 items-center justify-between">
        <Link to="/">
          <img src={logoAsset.url} alt="Adult Money" className="h-9 w-auto border border-border rounded-[10px]" />
        </Link>
        <p className="text-[13px] text-muted-foreground m-0">
          © {new Date().getFullYear()} Adult Money · Ships across India.
        </p>
      </div>
    </footer>
  );
}
