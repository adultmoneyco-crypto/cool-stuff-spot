import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { createShopifyCart } from "@/lib/shopify";
import type { ShopifyProduct } from "@/lib/shopify";
import { shopifyImg, shopifySrcSet } from "@/lib/shopify";
import { categoryFor } from "@/lib/productEmoji";
import { formatINR } from "@/lib/price";
import { microBrickKeyForHandle, MICRO_BRICK_CONTENT } from "@/lib/microBricks";

export function ProductCard({ product }: { product: ShopifyProduct }) {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const n = product.node;
  const variant = n.variants.edges[0]?.node;
  const price = n.priceRange.minVariantPrice;
  const image = n.images.edges[0]?.node;
  const microBrickKey = microBrickKeyForHandle(n.handle);
  const description = microBrickKey ? MICRO_BRICK_CONTENT[microBrickKey].tagline : n.description;
  const tag = categoryFor(
    n.title,
    (n as { productType?: string }).productType,
    (n as { tags?: string[] }).tags,
  );

  const onAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions ?? [],
    });
  };

  const onBuyNow = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!variant) return;
    const res = await createShopifyCart({ variantId: variant.id, quantity: 1 });
    if (res?.checkoutUrl) window.open(res.checkoutUrl, "_blank");
  };

  return (
    <div className="border border-border rounded-2xl bg-background overflow-hidden shadow-hard flex flex-col">
      <Link
        to="/product/$handle"
        params={{ handle: n.handle }}
        className="relative block bg-secondary aspect-square border-b border-border overflow-hidden"
      >
        {tag && (
          <span className="absolute top-3 left-3 z-10 font-mono text-[11px] font-bold bg-background border border-border rounded-md px-2 py-1">
            {tag}
          </span>
        )}
        {image ? (
          <img
            src={shopifyImg(image.url, { width: 600 })}
            srcSet={shopifySrcSet(image.url, [300, 450, 600, 900])}
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
            alt={image.altText ?? n.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
            No image
          </div>
        )}
      </Link>
      <div className="p-4 flex flex-col gap-2.5 flex-1">
        <div className="flex justify-between items-baseline gap-2">
          <Link
            to="/product/$handle"
            params={{ handle: n.handle }}
            className="text-[17px] font-bold leading-tight -tracking-[0.3px] line-clamp-2 hover:text-primary-deep"
          >
            {n.title}
          </Link>
          <div className="font-mono font-bold text-[15px] whitespace-nowrap">
            {formatINR(price.amount)}
          </div>
        </div>
        {description && (
          <p className="text-[13.5px] leading-snug text-muted-foreground line-clamp-2 flex-1">
            {description}
          </p>
        )}
        <div className="grid grid-cols-[1fr_auto] gap-2 mt-1">
          <button
            onClick={onBuyNow}
            disabled={isLoading || !variant}
            className="cursor-pointer font-bold text-sm bg-primary text-primary-foreground border border-border rounded-[10px] px-3 py-2.5 hover:brightness-95 disabled:opacity-60"
          >
            Buy now
          </button>
          <button
            onClick={onAdd}
            disabled={isLoading || !variant}
            title="Add to cart"
            aria-label={`Add ${n.title} to cart`}
            className="cursor-pointer font-bold text-base bg-background border border-border rounded-[10px] px-3.5 py-2.5 leading-none hover:bg-muted disabled:opacity-60"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "+"}
          </button>
        </div>
      </div>
    </div>
  );
}