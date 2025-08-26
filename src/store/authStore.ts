import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'user' | 'admin'
  preferences: {
    theme: 'light' | 'dark'
    currency: 'PEN' | 'USD'
    language: 'es' | 'en'
  }
  addresses: Address[]
  createdAt: string
}

export interface Address {
  id: string
  name: string
  street: string
  city: string
  zipCode: string
  country: string
  isDefault: boolean
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  
  // Actions
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (data: RegisterData) => Promise<void>
  updateProfile: (data: Partial<User>) => void
  addAddress: (address: Omit<Address, 'id'>) => void
  updateAddress: (id: string, address: Partial<Address>) => void
  deleteAddress: (id: string) => void
  setDefaultAddress: (id: string) => void
}

interface RegisterData {
  email: string
  password: string
  name: string
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          // Simular API call
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          const mockUser: User = {
            id: '1',
            email,
            name: email.split('@')[0],
            role: 'user',
            preferences: {
              theme: 'light',
              currency: 'PEN',
              language: 'es'
            },
            addresses: [],
            createdAt: new Date().toISOString()
          }
          
          set({ 
            user: mockUser, 
            isAuthenticated: true, 
            isLoading: false 
          })
        } catch (error) {
          set({ isLoading: false })
          throw new Error('Error de autenticación')
        }
      },

      logout: () => {
        set({ 
          user: null, 
          isAuthenticated: false 
        })
      },

      register: async (data: RegisterData) => {
        set({ isLoading: true })
        try {
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          const newUser: User = {
            id: Date.now().toString(),
            email: data.email,
            name: data.name,
            role: 'user',
            preferences: {
              theme: 'light',
              currency: 'PEN',
              language: 'es'
            },
            addresses: [],
            createdAt: new Date().toISOString()
          }
          
          set({ 
            user: newUser, 
            isAuthenticated: true, 
            isLoading: false 
          })
        } catch (error) {
          set({ isLoading: false })
          throw new Error('Error al registrar usuario')
        }
      },

      updateProfile: (data: Partial<User>) => {
        const user = get().user
        if (user) {
          set({ 
            user: { ...user, ...data } 
          })
        }
      },

      addAddress: (address: Omit<Address, 'id'>) => {
        const user = get().user
        if (user) {
          const newAddress: Address = {
            ...address,
            id: Date.now().toString()
          }
          
          // Si es la primera dirección, hacerla por defecto
          if (user.addresses.length === 0) {
            newAddress.isDefault = true
          }
          
          set({
            user: {
              ...user,
              addresses: [...user.addresses, newAddress]
            }
          })
        }
      },

      updateAddress: (id: string, addressData: Partial<Address>) => {
        const user = get().user
        if (user) {
          set({
            user: {
              ...user,
              addresses: user.addresses.map(addr =>
                addr.id === id ? { ...addr, ...addressData } : addr
              )
            }
          })
        }
      },

      deleteAddress: (id: string) => {
        const user = get().user
        if (user) {
          const remainingAddresses = user.addresses.filter(addr => addr.id !== id)
          
          // Si eliminamos la dirección por defecto, hacer la primera como por defecto
          if (remainingAddresses.length > 0 && 
              user.addresses.find(addr => addr.id === id)?.isDefault) {
            remainingAddresses[0].isDefault = true
          }
          
          set({
            user: {
              ...user,
              addresses: remainingAddresses
            }
          })
        }
      },

      setDefaultAddress: (id: string) => {
        const user = get().user
        if (user) {
          set({
            user: {
              ...user,
              addresses: user.addresses.map(addr => ({
                ...addr,
                isDefault: addr.id === id
              }))
            }
          })
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      })
    }
  )
)
