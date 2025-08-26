import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product } from './cartStore'

export interface WishlistItem {
  id: string
  product: Product
  addedAt: string
  notes?: string
}

interface WishlistState {
  items: WishlistItem[]
  
  // Actions
  addToWishlist: (product: Product, notes?: string) => void
  removeFromWishlist: (productId: string) => void
  clearWishlist: () => void
  isInWishlist: (productId: string) => boolean
  moveToCart: (productId: string) => void
  getTotalItems: () => number
  getItemByProductId: (productId: string) => WishlistItem | undefined
  updateNotes: (productId: string, notes: string) => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addToWishlist: (product: Product, notes?: string) => {
        const items = get().items
        const existingItem = items.find(item => item.product.id === product.id)
        
        if (!existingItem) {
          const newItem: WishlistItem = {
            id: `wishlist_${product.id}_${Date.now()}`,
            product,
            addedAt: new Date().toISOString(),
            notes
          }
          
          set({
            items: [...items, newItem]
          })
        }
      },

      removeFromWishlist: (productId: string) => {
        set({
          items: get().items.filter(item => item.product.id !== productId)
        })
      },

      clearWishlist: () => {
        set({ items: [] })
      },

      isInWishlist: (productId: string) => {
        return get().items.some(item => item.product.id === productId)
      },

      moveToCart: (productId: string) => {
        const item = get().items.find(item => item.product.id === productId)
        if (item) {
          // Aquí integraremos con el cart store
          get().removeFromWishlist(productId)
          return item.product
        }
      },

      getTotalItems: () => {
        return get().items.length
      },

      getItemByProductId: (productId: string) => {
        return get().items.find(item => item.product.id === productId)
      },

      updateNotes: (productId: string, notes: string) => {
        set({
          items: get().items.map(item =>
            item.product.id === productId 
              ? { ...item, notes }
              : item
          )
        })
      }
    }),
    {
      name: 'wishlist-storage',
      partialize: (state) => ({ items: state.items })
    }
  )
)
