import { toast } from 'sonner';
import { matchesRetailCart } from '@/lib/retailOffer';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  type ShopifyProduct,
  type ShopifyLineAttribute,
  type ShopifyCartLineInput,
  storefrontApiRequest,
  CART_QUERY,
  createShopifyCart,
  addLineToShopifyCart,
  updateShopifyCartLine,
  removeLineFromShopifyCart,
} from '@/lib/shopify';

export interface CartItem {
  cartKey: string;
  lineId: string | null;
  product: ShopifyProduct;
  variantId: string;
  variantTitle: string;
  price: { amount: string; currencyCode: string };
  quantity: number;
  selectedOptions: Array<{ name: string; value: string }>;
  attributes?: ShopifyLineAttribute[];
  sellingPlanId?: string | null;
}

interface CartStore {
  items: CartItem[];
  cartId: string | null;
  checkoutUrl: string | null;
  checkoutSubtotalCents: number | null;
  checkoutCurrency: string | null;
  isLoading: boolean;
  isSyncing: boolean;
  /** Bag drawer visibility, shared so add-to-bag nudges can open it. Not persisted. */
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, 'lineId' | 'cartKey'>) => Promise<void>;
  updateQuantity: (cartKey: string, quantity: number) => Promise<void>;
  removeItem: (cartKey: string) => Promise<void>;
  clearCart: () => void;
  syncCart: (force?: boolean) => Promise<void>;
  getCheckoutUrl: () => string | null;
}

function normalizeLineAttributes(attributes: ShopifyLineAttribute[] = []): ShopifyLineAttribute[] {
  return [...attributes]
    .filter(attribute => attribute.key.length > 0)
    .sort((left, right) => left.key.localeCompare(right.key) || left.value.localeCompare(right.value));
}

function buildCartKey(item: Pick<ShopifyCartLineInput, 'variantId' | 'attributes' | 'sellingPlanId'>): string {
  return JSON.stringify({
    variantId: item.variantId,
    sellingPlanId: item.sellingPlanId ?? null,
    attributes: normalizeLineAttributes(item.attributes),
  });
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      checkoutUrl: null,
      checkoutSubtotalCents: null,
      checkoutCurrency: null,
      isLoading: false,
      isSyncing: false,
      drawerOpen: false,
      setDrawerOpen: (open) => set({ drawerOpen: open }),

      addItem: async (item) => {
        if(get().isLoading || get().isSyncing) throw new Error('Please wait for your bag to finish updating.');
        item = {...item, sellingPlanId:null, attributes:[...(item.attributes || []).filter(a=>a.key!=='gea_purchase_mode'),{key:'gea_purchase_mode',value:'retail'}]};
        const { items, cartId, clearCart } = get();
        const cartKey = buildCartKey(item);
        const existingItem = items.find(i => i.cartKey === cartKey);

        set({ isLoading: true });
        try {
          if (!cartId) {
            const result = await createShopifyCart({
              variantId: item.variantId,
              quantity: item.quantity,
              attributes: item.attributes,
              sellingPlanId: item.sellingPlanId,
            });
            if (result) {
              set({
                cartId: result.cartId,
                checkoutUrl: result.checkoutUrl,
                items: [{ ...item, cartKey, lineId: result.lineId }],
              });
            } else { throw new Error('Could not create your bag. Please try again.'); }
          } else if (existingItem) {
            const newQuantity = existingItem.quantity + item.quantity;
            if (!existingItem.lineId) throw new Error("Please refresh your bag and try again.");
            const result = await updateShopifyCartLine(cartId, existingItem.lineId, newQuantity, {
              attributes: existingItem.attributes,
              sellingPlanId: existingItem.sellingPlanId,
            });
            if (result.success) {
              set({ items: get().items.map(i => i.cartKey === cartKey ? { ...i, quantity: newQuantity } : i) });
            } else if (result.cartNotFound) {
              clearCart();
              throw new Error('Your bag expired. Please add the piece again.');
            } else { throw new Error('Could not update your bag.'); }
          } else {
            const result = await addLineToShopifyCart(cartId, {
              variantId: item.variantId,
              quantity: item.quantity,
              attributes: item.attributes,
              sellingPlanId: item.sellingPlanId,
            });
            if (result.success) {
              set({ items: [...get().items, { ...item, cartKey, lineId: result.lineId ?? null }] });
            } else if (result.cartNotFound) {
              clearCart();
              throw new Error('Your bag expired. Please add the piece again.');
            } else { throw new Error('Could not add this piece. Please try again.'); }
          }
          await get().syncCart(true);
        } catch (error) {
          console.error('Failed to add item:', error);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      updateQuantity: async (cartKey, quantity) => {
        if(get().isLoading || get().isSyncing) return;
        if (quantity <= 0) { await get().removeItem(cartKey); return; }
        const { items, cartId, clearCart } = get();
        const item = items.find(i => i.cartKey === cartKey);
        if (!item?.lineId || !cartId) return;

        set({ isLoading: true });
        try {
          const result = await updateShopifyCartLine(cartId, item.lineId, quantity, {
            attributes: item.attributes,
            sellingPlanId: item.sellingPlanId,
          });
          if (result.success) {
            set({ items: get().items.map(i => i.cartKey === cartKey ? { ...i, quantity } : i), checkoutSubtotalCents: null });
            await get().syncCart(true);
          } else if (result.cartNotFound) { clearCart(); } else { throw new Error('Your bag could not be updated.'); }
        } catch (error) {
          console.error('Failed to update quantity:', error);
          toast.error('Your bag could not be updated. Please try again.');
        } finally {
          set({ isLoading: false });
        }
      },

      removeItem: async (cartKey) => {
        if(get().isLoading || get().isSyncing) return;
        const { items, cartId, clearCart } = get();
        const item = items.find(i => i.cartKey === cartKey);
        if (!item?.lineId || !cartId) return;

        set({ isLoading: true });
        try {
          const result = await removeLineFromShopifyCart(cartId, item.lineId);
          if (result.success) {
            const newItems = get().items.filter(i => i.cartKey !== cartKey);
            if (newItems.length === 0) clearCart(); else set({ items: newItems, checkoutSubtotalCents: null });
            if(newItems.length) await get().syncCart(true);
          } else if (result.cartNotFound) { clearCart(); } else { throw new Error('Your bag could not be updated.'); }
        } catch (error) {
          console.error('Failed to remove item:', error);
          toast.error('This piece could not be removed. Please try again.');
        } finally {
          set({ isLoading: false });
        }
      },

      clearCart: () => set({ items: [], cartId: null, checkoutUrl: null, checkoutSubtotalCents: null, checkoutCurrency: null }),
      getCheckoutUrl: () => get().checkoutUrl,

      syncCart: async (force = false) => {
        const { cartId, isSyncing, clearCart } = get();
        if (!cartId || isSyncing || (get().isLoading && !force)) return;

        set({ isSyncing: true });
        try {
          const data = await storefrontApiRequest(CART_QUERY, { id: cartId });
          if (!data) { set({ checkoutSubtotalCents: null }); return; }
          const cart = data?.data?.cart;
          if (!cart || cart.totalQuantity === 0) { clearCart(); return; }
          const lines = cart.lines?.edges?.map((e: {node: {id:string;quantity:number;merchandise:{id:string;price:{amount:string;currencyCode:string}};sellingPlanAllocation?:unknown}}) => e.node) || [];
          const items = get().items.map(item => {
            const line = lines.find((line: {id:string})=>line.id===item.lineId);
            return line ? {...item, quantity:line.quantity, price:line.merchandise.price} : item;
          });
          // Shopify caps a line at available stock; tell the shopper instead of silently changing the bag.
          for (const item of items) {
            const before = get().items.find(i => i.cartKey === item.cartKey);
            if (before && item.quantity < before.quantity) {
              toast.info(`Only ${item.quantity} of ${item.product.node.title} available. Your bag was updated.`, { position: 'top-center' });
            }
          }
          const represented=matchesRetailCart(items, lines, cart.totalQuantity);
          const hasSellingPlan=lines.some((line:{sellingPlanAllocation?:unknown})=>Boolean(line.sellingPlanAllocation));
          set({ items, checkoutUrl:cart.checkoutUrl || get().checkoutUrl,
            checkoutSubtotalCents:represented && !hasSellingPlan && Number.isFinite(Number(cart.cost?.subtotalAmount?.amount)) ? Math.round(Number(cart.cost?.subtotalAmount?.amount)*100) - (cart.discountAllocations || []).reduce((sum:number,d:{discountedAmount:{amount:string}})=>sum+Math.round(Number(d.discountedAmount.amount)*100),0) : null,
            checkoutCurrency:cart.cost?.subtotalAmount?.currencyCode || null });
        } catch (error) {
          console.error('Failed to sync cart:', error);
          set({checkoutSubtotalCents:null});
        } finally {
          set({ isSyncing: false });
        }
      },
    }),
    {
      // Keep old rental carts intact in storage; retail starts with a fresh marked cart.
      name: 'gea-retail-cart-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, cartId: state.cartId, checkoutUrl: state.checkoutUrl }),
    }
  )
);
