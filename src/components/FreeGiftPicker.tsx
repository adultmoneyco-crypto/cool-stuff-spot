import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Gift, X, Loader2 } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { FREE_GIFT_THRESHOLD, MICRO_BRICK_HANDLES } from "@/lib/microBricks";
import { PRODUCTS_QUERY, storefrontApiRequest, shopifyImg, type ShopifyProduct } from "@/lib/shopify";

/** Paid DIY Bricks units in the cart. The free gift line does not count. */
export function usePaidDiyBrickCount(): number {
  return useCartStore((s) =>
    s.items.reduce(
      (sum, i) => (!i.isGift && MICRO_BRICK_HANDLES.includes(i.product.node.handle) ? sum + i.quantity : sum),
      0,
    ),
  );
}

export function OfferNote({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 border border-border rounded-xl bg-background px-3.5 py-2.5 shadow-hard-sm ${className}`}>
      <Gift className="w-4 h-4 text-primary-deep flex-shrink-0" />
      <p className="m-0 text-[13px] font-semibold">
        Buy {FREE_GIFT_THRESHOLD}, get 1 free. Pick your free brick in the cart.
      </p>
    </div>
  );
}

const giftProductsQuery = {
  queryKey: ["products"],
  queryFn: async () => {
    const data = await storefrontApiRequest(PRODUCTS_QUERY, { first: 24 });
    return (data?.data?.products?.edges ?? []) as ShopifyProduct[];
  },
  staleTime: 60_000,
};

/** Cart drawer block: nudge below the threshold, picker at or above it. */
export function FreeGiftPicker() {
  const paidCount = usePaidDiyBrickCount();
  const gift = useCartStore((s) => s.items.find((i) => i.isGift));
  const addGift = useCartStore((s) => s.addGift);
  const removeGift = useCartStore((s) => s.removeGift);
  const isLoading = useCartStore((s) => s.isLoading);
  const eligible = paidCount >= FREE_GIFT_THRESHOLD;

  // Gift is no longer earned: drop the line automatically.
  useEffect(() => {
    if (gift && !eligible) void removeGift();
  }, [gift, eligible, removeGift]);

  const { data: products = [] } = useQuery({ ...giftProductsQuery, enabled: eligible && !gift });

  if (paidCount === 0 && !gift) return null;

  if (!eligible) {
    const need = FREE_GIFT_THRESHOLD - paidCount;
    return (
      <div className="border border-border rounded-xl bg-background p-3.5 shadow-hard-sm">
        <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-muted-foreground m-0">
          Buy {FREE_GIFT_THRESHOLD}, get 1 free
        </p>
        <p className="mt-1.5 text-[14px] font-semibold m-0">
          Add {need} more DIY Brick{need === 1 ? "" : "s"} to get one free.
        </p>
      </div>
    );
  }

  if (gift) {
    return (
      <div className="border border-border rounded-xl bg-background p-3.5 shadow-hard-sm">
        <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-primary-deep m-0">
          Your free brick
        </p>
        <div className="mt-2 flex items-center gap-3">
          <div className="w-12 h-12 rounded-md overflow-hidden border border-border bg-secondary/40 flex-shrink-0">
            {gift.product.node.images?.edges?.[0]?.node && (
              <img
                src={shopifyImg(gift.product.node.images.edges[0].node.url, { width: 96 })}
                alt={gift.product.node.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <p className="flex-1 min-w-0 m-0 text-[14px] font-semibold truncate">{gift.product.node.title}</p>
          <button
            type="button"
            onClick={() => void removeGift()}
            disabled={isLoading}
            className="font-mono text-[12px] font-bold border border-border rounded-lg px-2.5 py-1.5 hover:bg-muted disabled:opacity-60"
          >
            Remove
          </button>
        </div>
        <GiftGrid
          title="Change your pick"
          onSelect={(p, variantId, price, variantTitle) =>
            void addGift({ product: p, variantId, variantTitle, price, selectedOptions: [] })
          }
          currentVariantId={gift.variantId}
        />
      </div>
    );
  }

  return (
    <div className="border border-border rounded-xl bg-background p-3.5 shadow-hard-sm">
      <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-primary-deep m-0">
        Pick your free brick
      </p>
      <p className="mt-1.5 text-[13px] text-muted-foreground m-0">
        You have {paidCount} DIY Bricks. Choose one more, on us.
      </p>
      {isLoading && <Loader2 className="mt-2 w-4 h-4 animate-spin" />}
      <GiftOptions
        products={products}
        onSelect={(p, variantId, price, variantTitle) =>
          void addGift({ product: p, variantId, variantTitle, price, selectedOptions: [] })
        }
      />
    </div>
  );
}

type SelectFn = (
  p: ShopifyProduct,
  variantId: string,
  price: { amount: string; currencyCode: string },
  variantTitle: string,
) => void;

function GiftOptions({
  products,
  onSelect,
  currentVariantId,
}: {
  products: ShopifyProduct[];
  onSelect: SelectFn;
  currentVariantId?: string;
}) {
  const isLoading = useCartStore((s) => s.isLoading);
  const order = new Map(MICRO_BRICK_HANDLES.map((h, i) => [h, i]));
  const items = products
    .filter((p) => order.has(p.node.handle))
    .sort((a, b) => (order.get(a.node.handle) ?? 0) - (order.get(b.node.handle) ?? 0));

  if (items.length === 0) return null;

  return (
    <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
      {items.map((p) => {
        const variant = p.node.variants.edges.find((v) => v.node.availableForSale)?.node;
        const selected = variant?.id === currentVariantId;
        return (
          <button
            key={p.node.id}
            type="button"
            disabled={!variant || isLoading || selected}
            onClick={() => variant && onSelect(p, variant.id, variant.price, variant.title)}
            className={`text-left border rounded-lg p-1.5 transition ${
              selected ? "border-primary bg-primary/10" : "border-border bg-background hover:bg-muted"
            } disabled:opacity-60`}
          >
            <div className="aspect-square rounded-md overflow-hidden bg-secondary/40 mb-1.5">
              {p.node.images?.edges?.[0]?.node && (
                <img
                  src={shopifyImg(p.node.images.edges[0].node.url, { width: 200 })}
                  alt={p.node.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <p className="m-0 text-[11px] font-semibold leading-tight line-clamp-2">{p.node.title}</p>
            <p className="m-0 font-mono text-[10px] font-bold uppercase text-primary-deep">
              {selected ? "Picked" : "Free"}
            </p>
          </button>
        );
      })}
    </div>
  );
}

function GiftGrid({
  title,
  onSelect,
  currentVariantId,
}: {
  title: string;
  onSelect: SelectFn;
  currentVariantId: string;
}) {
  const [open, setOpen] = useToggle();
  const { data: products = [] } = useQuery({ ...giftProductsQuery, enabled: open });

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="font-mono text-[12px] font-bold underline underline-offset-2"
      >
        {open ? "Close" : title}
      </button>
      {open && (
        <>
          <GiftOptions products={products} onSelect={onSelect} currentVariantId={currentVariantId} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close picker"
            className="sr-only"
          >
            <X className="w-3 h-3" />
          </button>
        </>
      )}
    </div>
  );
}

import { useState } from "react";
function useToggle() {
  return useState(false);
}
