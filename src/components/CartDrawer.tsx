import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ShoppingCart, Minus, Plus, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { FreeGiftPicker } from "@/components/FreeGiftPicker";

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const { items, cartCost, isLoading, isSyncing, updateQuantity, removeItem, getCheckoutUrl, syncCart } = useCartStore();
  const paidItems = items.filter((i) => !i.isGift);
  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const localTotal = paidItems.reduce((s, i) => s + parseFloat(i.price.amount) * i.quantity, 0);
  // Shopify is the source of truth for the total; the local sum is only a first-paint fallback.
  const totalPrice = cartCost ? parseFloat(cartCost.subtotalAmount.amount) : localTotal;
  const currency = cartCost?.subtotalAmount.currencyCode ?? items[0]?.price.currencyCode ?? "";

  useEffect(() => { if (open) syncCart(); }, [open, syncCart]);

  const handleCheckout = () => {
    const url = getCheckoutUrl();
    if (url) { window.open(url, "_blank"); setOpen(false); }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open cart"
          className="font-mono text-[13px] font-bold border border-border rounded-lg px-3 py-[7px] bg-background hover:bg-muted transition-colors whitespace-nowrap inline-flex items-center gap-2"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          Cart · {totalItems}
        </button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full">
        <SheetHeader className="flex-shrink-0">
          <SheetTitle className="font-pixel text-primary">Your Stash</SheetTitle>
          <SheetDescription>
            {totalItems === 0 ? "Empty. Go grab something." : `${totalItems} item${totalItems !== 1 ? "s" : ""} loaded`}
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col flex-1 pt-6 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-center">
              <div>
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Your cart is empty</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto pr-2 min-h-0">
                <div className="space-y-4 pb-4">
                  {paidItems.map((item) => (
                    <div key={item.variantId} className="flex gap-4 p-2 border border-border rounded-md bg-card">
                      <div className="w-16 h-16 bg-secondary/40 rounded-md overflow-hidden flex-shrink-0">
                        {item.product.node.images?.edges?.[0]?.node && (
                          <img src={item.product.node.images.edges[0].node.url} alt={item.product.node.title} loading="lazy" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{item.product.node.title}</h4>
                        <p className="text-sm text-muted-foreground truncate">{item.selectedOptions.map((o) => o.value).join(" • ")}</p>
                        <p className="font-semibold text-primary">{item.price.currencyCode} {parseFloat(item.price.amount).toFixed(2)}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeItem(item.variantId)} aria-label="Remove item">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.variantId, item.quantity - 1)} aria-label="Decrease">
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.variantId, item.quantity + 1)} aria-label="Increase">
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <FreeGiftPicker />
                </div>
              </div>
              <div className="flex-shrink-0 space-y-4 pt-4 border-t bg-background">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Subtotal</span>
                  <span className="text-xl font-bold text-primary">{currency} {totalPrice.toFixed(2)}</span>
                </div>
                <p className="text-[11px] text-muted-foreground -mt-2">Offers and shipping are applied at checkout.</p>
                <Button onClick={handleCheckout} variant="coin" className="w-full" size="lg" disabled={isLoading || isSyncing}>
                  {isLoading || isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : <><ExternalLink className="w-4 h-4 mr-2" />Cash Out</>}
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}