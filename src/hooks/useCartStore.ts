import { create } from 'zustand';
import { addItem, removeItem, setQty } from '../cart/cart';
import { loadCart, saveCart } from '../storage/cart-storage';
import type { CartLine } from '../types';

type CartState = {
  lines: CartLine[];
  add: (productId: number) => void;
  remove: (productId: number) => void;
  decrease: (productId: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()((set) => ({
  lines: loadCart(),
  add: (productId) => set((state) => ({ lines: addItem(state.lines, productId) })),
  remove: (productId) => set((state) => ({ lines: removeItem(state.lines, productId) })),
  decrease: (productId) => set(({ lines }) => {
    const line = lines.find((item) => item.productId === productId);
    return { lines: line ? setQty(lines, productId, line.qty - 1) : lines };
  }),
  clear: () => set((state) => state.lines.length ? { lines: [] } : state),
}));

useCartStore.subscribe((state) => saveCart(state.lines));
