'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  id: string
  slug: string
  name: string
  price: number
  image: string
  volume: string
  quantity: number
}

type CartStore = {
  items: CartItem[]
  wishlist: string[]
  addItem: (item: CartItem) => void
  removeItem: (id: string, volume: string) => void
  updateQty: (id: string, volume: string, qty: number) => void
  clearCart: () => void
  toggleWishlist: (id: string) => void
  isInWishlist: (id: string) => boolean
  itemCount: () => number
  subtotal: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      wishlist: [],

      addItem: (newItem) =>
        set((state) => {
          const key = `${newItem.id}-${newItem.volume}`
          const existing = state.items.find(
            (i) => `${i.id}-${i.volume}` === key
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                `${i.id}-${i.volume}` === key
                  ? { ...i, quantity: i.quantity + newItem.quantity }
                  : i
              ),
            }
          }
          return { items: [...state.items, newItem] }
        }),

      removeItem: (id, volume) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.id === id && i.volume === volume)
          ),
        })),

      updateQty: (id, volume, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter(
                  (i) => !(i.id === id && i.volume === volume)
                )
              : state.items.map((i) =>
                  i.id === id && i.volume === volume
                    ? { ...i, quantity: qty }
                    : i
                ),
        })),

      clearCart: () => set({ items: [] }),

      toggleWishlist: (id) =>
        set((state) => ({
          wishlist: state.wishlist.includes(id)
            ? state.wishlist.filter((wid) => wid !== id)
            : [...state.wishlist, id],
        })),

      isInWishlist: (id) => get().wishlist.includes(id),

      itemCount: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),

      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: 'nexaweb-cart' }
  )
)
