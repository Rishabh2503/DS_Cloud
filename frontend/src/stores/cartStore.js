import { create } from 'zustand';
export const useCartStore = create((set, get) => ({
    items: [],
    totalPrice: 0,
    addItem: (item, quantity) => {
        const { items } = get();
        const existingItem = items.find((i) => i.menuItemId === item._id);
        if (existingItem) {
            existingItem.quantity += quantity;
        }
        else {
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
