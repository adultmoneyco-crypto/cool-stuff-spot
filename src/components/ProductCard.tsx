import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Loader2, Plus } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import type { ShopifyProduct } from "@/lib/shopify";

export function ProductCard({ product }: { product: ShopifyProduct }) {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const variant = product.node.variants.edges[0]?.node;
  const image = product.node.images.edges[0]?.node;
  const price = product.node.priceRange.minVariantPrice;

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
      params={{ handle: product.node.handle }}
      className="group block border-2 border-border rounded-lg overflow-hidden bg-card hover:border-primary transition-colors"
    >
      <div className="aspect-square bg-secondary/40 overflow-hidden">
        {image ? (
          <img
            src={image.url}
            alt={image.altText ?? product.node.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">No image</div>
        )}
      </div>
      <div className="p-3 sm:p-4 space-y-2">
        <h3 className="font-medium text-sm sm:text-base line-clamp-2 min-h-[2.5rem]">{product.node.title}</h3>
        <div className="flex items-center justify-between gap-2">
          <span className="font-pixel text-primary text-xs sm:text-sm">
            {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
          </span>
          <Button
            variant="coin"
            size="sm"
            onClick={onAdd}
            disabled={isLoading || !variant}
            aria-label={`Add ${product.node.title} to cart`}
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </Link>
  );
}