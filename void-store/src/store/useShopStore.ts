import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types/product';

type CartItem = {
  product: Product;
  size: string;
  quantity: number;
};

type ShopState = {
  selectedId: number | null;
  selectedSize: string;
  cart: CartItem[];
  isCartOpen: boolean;

  selectProduct: (id: number) => void;
  clearSelection: () => void;
  setSize: (size: string) => void;

  addToCart: (product: Product, size: string) => void;
  removeFromCart: (id: number, size: string) => void;
  changeQuantity: (
    id: number,
    size: string,
    amount: number
  ) => void;

  toggleCart: () => void;
  clearCart: () => void;
};

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      selectedId: null,
      selectedSize: 'M',
      cart: [],
      isCartOpen: false,

      selectProduct: (id) =>
        set((state) => ({
          selectedId:
            state.selectedId === id ? null : id,
          selectedSize: 'M'
        })),

      clearSelection: () =>
        set({ selectedId: null }),

      setSize: (size) =>
        set({ selectedSize: size }),

      addToCart: (product, size) =>
        set((state) => {
          const existing = state.cart.find(
            (item) =>
              item.product.id === product.id &&
              item.size === size
          );

          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id &&
                item.size === size
                  ? {
                      ...item,
                      quantity: item.quantity + 1
                    }
                  : item
              )
            };
          }

          return {
            cart: [
              ...state.cart,
              { product, size, quantity: 1 }
            ]
          };
        }),

      removeFromCart: (id, size) =>
        set((state) => ({
          cart: state.cart.filter(
            (item) =>
              !(
                item.product.id === id &&
                item.size === size
              )
          )
        })),

      changeQuantity: (id, size, amount) =>
        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.product.id === id &&
              item.size === size
                ? {
                    ...item,
                    quantity: item.quantity + amount
                  }
                : item
            )
            .filter((item) => item.quantity > 0)
        })),

      toggleCart: () =>
        set((state) => ({
          isCartOpen: !state.isCartOpen
        })),

      clearCart: () =>
        set({ cart: [] })
    }),
    {
      name: 'void-shop-storage',
      partialize: (state) => ({
        cart: state.cart
      })
    }
  )
);