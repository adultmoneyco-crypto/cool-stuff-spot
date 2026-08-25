import { Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/ProductCard";
import { MICRO_BRICK_HANDLES } from "@/lib/microBricks";
import bannerAsset from "@/assets/diy-bricks-banner.jpg.asset.json";
import type { ShopifyProduct } from "@/lib/shopify";

export const DIY_BRICKS_BANNER = bannerAsset.url;

export function filterDiyBricks(products: ShopifyProduct[]): ShopifyProduct[] {
  const order = new Map(MICRO_BRICK_HANDLES.map((h, i) => [h, i]));
  return products
    .filter((p) => order.has(p.node.handle))
    .sort((a, b) => (order.get(a.node.handle) ?? 0) - (order.get(b.node.handle) ?? 0));
}

export function DiyBricksBanner({ priority = false }: { priority?: boolean }) {
  return (
    <div className="border border-border rounded-[18px] bg-secondary shadow-hard-lg overflow-hidden">
      <img
        src={DIY_BRICKS_BANNER}
        alt="Eight micro brick figures built from tiny plastic bricks, lined up on a concrete surface"
        width={1920}
        height={1080}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className="w-full h-auto block"
      />
    </div>
  );
}

export function DiyBricksSection({ products }: { products: ShopifyProduct[] }) {
  const items = filterDiyBricks(products).slice(0, 4);
  if (items.length === 0) return null;
  return (
    <section id="diy-bricks" className="mx-auto max-w-6xl px-5 sm:px-6 pt-14">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-[30px] font-bold -tracking-[0.5px]">DIY Bricks</h2>
          <p className="text-[15px] text-muted-foreground mt-2 max-w-[560px]">
            Eight micro brick builds, each one an evening long project that ends up on your desk. All ₹549.
          </p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {items.map((p) => (
          <ProductCard key={p.node.id} product={p} />
        ))}
        <Link
          to="/diy-bricks"
          className="group min-h-[280px] border border-border rounded-2xl bg-primary text-primary-foreground shadow-hard flex flex-col items-center justify-center gap-3 p-6 text-center hover:brightness-95"
        >
          <span className="text-[28px] font-bold leading-tight">View all</span>
          <span className="font-mono text-[13px] font-bold">8 DIY BRICKS →</span>
        </Link>
      </div>
    </section>
  );
}
