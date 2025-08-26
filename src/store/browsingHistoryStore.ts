import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product } from './cartStore'

export interface BrowsingHistoryItem {
  id: string
  product: Product
  viewedAt: string
  viewDuration?: number
}

interface BrowsingHistoryState {
  history: BrowsingHistoryItem[]
  
  // Actions
  addToHistory: (product: Product) => void
  removeFromHistory: (productId: string) => void
  clearHistory: () => void
  getRecentItems: (limit?: number) => BrowsingHistoryItem[]
  isInHistory: (productId: string) => boolean
  getRelatedProducts: (currentProductId: string, limit?: number) => Product[]
}

export const useBrowsingHistoryStore = create<BrowsingHistoryState>()(
  persist(
    (set, get) => ({
      history: [],

      addToHistory: (product: Product) => {
        const history = get().history
        const existingIndex = history.findIndex(item => item.product.id === product.id)
        
        const newItem: BrowsingHistoryItem = {
          id: `history_${product.id}_${Date.now()}`,
          product,
          viewedAt: new Date().toISOString()
        }

        let newHistory: BrowsingHistoryItem[]
        
        if (existingIndex >= 0) {
          // Si ya existe, lo mueve al principio y actualiza la fecha
          newHistory = [newItem, ...history.filter(item => item.product.id !== product.id)]
        } else {
          // Si no existe, lo agrega al principio
          newHistory = [newItem, ...history]
        }

        // Mantener solo los últimos 50 productos
        newHistory = newHistory.slice(0, 50)

        set({ history: newHistory })
      },

      removeFromHistory: (productId: string) => {
        set({
          history: get().history.filter(item => item.product.id !== productId)
        })
      },

      clearHistory: () => {
        set({ history: [] })
      },

      getRecentItems: (limit = 10) => {
        return get().history.slice(0, limit)
      },

      isInHistory: (productId: string) => {
        return get().history.some(item => item.product.id === productId)
      },

      getRelatedProducts: (currentProductId: string, limit = 4) => {
        const history = get().history
        const currentProduct = history.find(item => item.product.id === currentProductId)
        
        if (!currentProduct) return []

        // Filtrar productos de la misma categoría o similares
        const relatedItems = history
          .filter(item => 
            item.product.id !== currentProductId && 
            (item.product.category === currentProduct.product.category ||
             item.product.name.toLowerCase().includes(currentProduct.product.category?.toLowerCase() || ''))
          )
          .slice(0, limit)

        return relatedItems.map(item => item.product)
      }
    }),
    {
      name: 'browsing-history-storage',
      partialize: (state) => ({ history: state.history })
    }
  )
)
