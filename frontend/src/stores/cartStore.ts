import { create } from 'zustand';
import { MenuItem, CartItem } from '../types';

interface CartStore {
  items: CartItem[];
  totalPrice: number;
  
  addItem: (item: MenuItem, quantity: number) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  totalPrice: 0,

  addItem: (item, quantity) => {
    const { items } = get();
    const existingItem = items.find((i) => i.menuItemId === item._id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      items.push({
        menuItemId: item._id,
        quantity,
        price: item.price,
        menuItem: item,
      });
    }

    set({ items, totalPrice: get().getTotalPrice() });
  },

  removeItem: (menuItemId) => {
    const { items } = get();
    set({ 
      items: items.filter((i) => i.menuItemId !== menuItemId),
      totalPrice: get().getTotalPrice(),
    });
  },

  updateQuantity: (menuItemId, quantity) => {
    const { items } = get();
    const item = items.find((i) => i.menuItemId === menuItemId);
    if (item) {
      item.quantity = Math.max(1, quantity);
    }
    set({ items, totalPrice: get().getTotalPrice() });
  },

  clearCart: () => {
    set({ items: [], totalPrice: 0 });
  },

  getTotalPrice: () => {
    const { items } = get();
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  },
}));
