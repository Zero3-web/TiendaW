import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product } from './cartStore'

interface ComparisonState {
  items: Product[]
  
  // Actions
  addToComparison: (product: Product) => void
  removeFromComparison: (productId: string) => void
  clearComparison: () => void
  isInComparison: (productId: string) => boolean
}

export const useComparisonStore = create<ComparisonState>()(
  persist(
    (set, get) => ({
      items: [],

      addToComparison: (product) => {
        const { items } = get()
        
        // Límite de 4 productos para comparar
        if (items.length >= 4) {
          return // No agregar más de 4 productos
        }

        // No agregar si ya está en la comparación
        if (items.some(item => item.id === product.id)) {
          return
        }

        set({
          items: [...items, product]
        })
      },

      removeFromComparison: (productId) => {
        set({
          items: get().items.filter(item => item.id !== productId)
        })
      },

      clearComparison: () => {
        set({ items: [] })
      },

      isInComparison: (productId) => {
        return get().items.some(item => item.id === productId)
      }
    }),
    {
      name: 'comparison-storage',
      version: 1
    }
  )
)
