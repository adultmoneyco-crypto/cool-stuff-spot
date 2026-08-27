import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  CART_QUERY,
  createShopifyCart,
  addLineToShopifyCart,
  addGiftLineToShopifyCart,
  updateShopifyCartLine,
  removeLineFromShopifyCart,
  storefrontApiRequest,
  type ShopifyProduct,
} from "@/lib/shopify";

export interface CartItem {
  lineId: string | null;
  product: ShopifyProduct;
  variantId: string;
  variantTitle: string;
  price: { amount: string; currencyCode: string };
  quantity: number;
  selectedOptions: Array<{ name: string; value: string }>;
  isGift?: boolean;
}

export interface CartCost {
  subtotalAmount: { amount: string; currencyCode: string };
  totalAmount: { amount: string; currencyCode: string };
}

interface CartStore {
  items: CartItem[];
  cartId: string | null;
  cartCost: CartCost | null;
  checkoutUrl: string | null;
  isLoading: boolean;
  isSyncing: boolean;
  addItem: (item: Omit<CartItem, "lineId">) => Promise<void>;
  updateQuantity: (variantId: string, quantity: number) => Promise<void>;
  removeItem: (variantId: string) => Promise<void>;
  addGift: (item: Omit<CartItem, "lineId" | "isGift" | "quantity">) => Promise<void>;
  removeGift: () => Promise<void>;
  clearCart: () => void;
  syncCart: () => Promise<void>;
  getCheckoutUrl: () => string | null;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      cartCost: null,
      checkoutUrl: null,
      isLoading: false,
      isSyncing: false,

      addItem: async (item) => {
        const { items, cartId, clearCart } = get();
        const existing = items.find((i) => i.variantId === item.variantId && !i.isGift);
        set({ isLoading: true });
        try {
          if (!cartId) {
            const res = await createShopifyCart({ variantId: item.variantId, quantity: item.quantity });
            if (res) set({ cartId: res.cartId, checkoutUrl: res.checkoutUrl, items: [{ ...item, lineId: res.lineId }] });
          } else if (existing) {
            if (!existing.lineId) return;
            const newQty = existing.quantity + item.quantity;
            const res = await updateShopifyCartLine(cartId, existing.lineId, newQty);
            if (res.success) {
              set({ items: get().items.map((i) => i.lineId === existing.lineId ? { ...i, quantity: newQty } : i) });
            } else if (res.cartNotFound) clearCart();
          } else {
            const res = await addLineToShopifyCart(cartId, { variantId: item.variantId, quantity: item.quantity });
            if (res.success) {
              set({ items: [...get().items, { ...item, lineId: res.lineId ?? null }] });
            } else if (res.cartNotFound) clearCart();
          }
        } catch (e) {
          console.error("addItem", e);
        } finally {
          set({ isLoading: false });
          void get().syncCart();
        }
      },

      updateQuantity: async (variantId, quantity) => {
        if (quantity <= 0) return get().removeItem(variantId);
        const { items, cartId, clearCart } = get();
        const item = items.find((i) => i.variantId === variantId && !i.isGift);
        if (!item?.lineId || !cartId) return;
        set({ isLoading: true });
        try {
          const res = await updateShopifyCartLine(cartId, item.lineId, quantity);
          if (res.success) set({ items: get().items.map((i) => i.lineId === item.lineId ? { ...i, quantity } : i) });
          else if (res.cartNotFound) clearCart();
        } finally {
          set({ isLoading: false });
          void get().syncCart();
        }
      },

      removeItem: async (variantId) => {
        const { items, cartId, clearCart } = get();
        const item = items.find((i) => i.variantId === variantId && !i.isGift);
        if (!item?.lineId || !cartId) return;
        set({ isLoading: true });
        try {
          const res = await removeLineFromShopifyCart(cartId, item.lineId);
          if (res.success) {
            const next = get().items.filter((i) => i.lineId !== item.lineId);
            next.length === 0 ? clearCart() : set({ items: next });
          } else if (res.cartNotFound) clearCart();
        } finally {
          set({ isLoading: false });
          void get().syncCart();
        }
      },

      addGift: async (item) => {
        const { cartId, clearCart } = get();
        if (!cartId) return;
        await get().removeGift();
        set({ isLoading: true });
        try {
          const res = await addGiftLineToShopifyCart(cartId, item.variantId);
          if (res.success) {
            set({ items: [...get().items, { ...item, quantity: 1, isGift: true, lineId: res.lineId ?? null }] });
          } else if (res.cartNotFound) clearCart();
        } catch (e) {
          console.error("addGift", e);
        } finally {
          set({ isLoading: false });
          void get().syncCart();
        }
      },

      removeGift: async () => {
        const { items, cartId, clearCart } = get();
        const gift = items.find((i) => i.isGift);
        if (!gift || !cartId) return;
        set({ isLoading: true });
        try {
          if (gift.lineId) {
            const res = await removeLineFromShopifyCart(cartId, gift.lineId);
            if (res.cartNotFound) { clearCart(); return; }
          }
          const next = get().items.filter((i) => !i.isGift);
          next.length === 0 ? clearCart() : set({ items: next });
        } catch (e) {
          console.error("removeGift", e);
        } finally {
          set({ isLoading: false });
          void get().syncCart();
        }
      },

      clearCart: () => set({ items: [], cartId: null, cartCost: null, checkoutUrl: null }),
      getCheckoutUrl: () => get().checkoutUrl,


      syncCart: async () => {
        const { cartId, isSyncing, clearCart } = get();
        if (!cartId || isSyncing) return;
        set({ isSyncing: true });
        try {
          const data = await storefrontApiRequest(CART_QUERY, { id: cartId });
          if (!data) return;
          const cart = data?.data?.cart;
          if (!cart || cart.totalQuantity === 0) { clearCart(); return; }
          set({ cartCost: cart.cost ?? null });
        } catch (e) {
          console.error("syncCart", e);
        } finally {
          set({ isSyncing: false });
        }
      },
    }),
    {
      name: "shopify-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items, cartId: s.cartId, checkoutUrl: s.checkoutUrl }),
    }
  )
);