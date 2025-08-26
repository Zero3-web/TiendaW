import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Tipo para un producto
export interface Product {
  id: string
  name: string
  price: number
  image: string
  description?: string
  category?: string
  stock?: number
}

// Tipo para un item del carrito
export interface CartItem extends Product {
  quantity: number
}

// Tipo para el estado del carrito
interface CartState {
  items: CartItem[]
  isOpen: boolean
  // Acciones del carrito
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  setCartOpen: (isOpen: boolean) => void
  // Getters computados
  getTotalItems: () => number
  getTotalPrice: () => number
  getItemById: (productId: string) => CartItem | undefined
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product: Product) => {
        const items = get().items
        const existingItem = items.find((item) => item.id === product.id)

        if (existingItem) {
          // Si el producto ya existe, incrementar cantidad
          set({
            items: items.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          })
        } else {
          // Si es un nuevo producto, agregarlo al carrito
          set({
            items: [...items, { ...product, quantity: 1 }],
          })
        }
      },

      removeItem: (productId: string) => {
        set({
          items: get().items.filter((item) => item.id !== productId),
        })
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }

        set({
          items: get().items.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          ),
        })
      },

      clearCart: () => {
        set({ items: [] })
      },

      toggleCart: () => {
        set({ isOpen: !get().isOpen })
      },

      setCartOpen: (isOpen: boolean) => {
        set({ isOpen })
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        )
      },

      getItemById: (productId: string) => {
        return get().items.find((item) => item.id === productId)
      },
    }),
    {
      name: 'cart-storage', // Nombre para localStorage
      // Solo persistir los items del carrito, no el estado de isOpen
      partialize: (state) => ({ items: state.items }),
    }
  )
)
