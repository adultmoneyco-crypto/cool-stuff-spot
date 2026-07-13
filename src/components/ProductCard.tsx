import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import type { ShopifyProduct } from "@/lib/shopify";
import { emojiFor, categoryFor } from "@/lib/productEmoji";

export function ProductCard({ product }: { product: ShopifyProduct }) {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const n = product.node;
  const variant = n.variants.edges[0]?.node;
  const price = n.priceRange.minVariantPrice;
  const emoji = emojiFor(n.title, (n as { productType?: string }).productType, (n as { tags?: string[] }).tags);
  const category = categoryFor(n.title, (n as { productType?: string }).productType, (n as { tags?: string[] }).tags);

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

  return (
    <Link
      to="/product/$handle"
      params={{ handle: n.handle }}
      className="group block border-2 border-border rounded-lg overflow-hidden bg-card shadow-hard hover:-translate-y-0.5 transition-transform"
    >
      <div className="relative aspect-square bg-tile flex items-center justify-center">
        {category && (
          <span className="absolute top-2 left-2 font-pixel text-[9px] px-2 py-1 border-2 border-border bg-background rounded">
            {category}
          </span>
        )}
        <span className="text-6xl sm:text-7xl select-none" role="img" aria-label={n.title}>
          {emoji}
        </span>
      </div>
      <div className="p-3 sm:p-4 space-y-3 border-t-2 border-border">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-pixel text-[11px] sm:text-xs leading-tight line-clamp-2 min-h-[2.2rem] flex-1">
            {n.title}
          </h3>
          <span className="font-pixel text-primary text-[11px] sm:text-xs whitespace-nowrap">
            ${parseFloat(price.amount).toFixed(0)}
          </span>
        </div>
        {n.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">{n.description}</p>
        )}
        <Button
          variant="pixel"
          size="sm"
          onClick={onAdd}
          disabled={isLoading || !variant}
          className="w-full font-pixel text-[10px]"
          aria-label={`Add ${n.title} to cart`}
        >
          {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : "Add to cart"}
        </Button>
      </div>
    </Link>
  );
}