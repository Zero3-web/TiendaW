'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useWishlistStore } from '@/store/wishlistStore'
import { Product } from '@/store/cartStore'
import { useCommonToasts } from '@/components/ui/Toast'

interface WishlistButtonProps {
  product: Product
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function WishlistButton({ product, size = 'md', className = '' }: WishlistButtonProps) {
  const { items, addToWishlist, removeFromWishlist } = useWishlistStore()
  const { success, info } = useCommonToasts()
  
  const isInWishlist = items.some(item => item.product.id === product.id)

  const sizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12'
  }

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  }

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isInWishlist) {
      removeFromWishlist(product.id)
      info('Removido de favoritos', `${product.name} ha sido removido de tus favoritos`)
    } else {
      addToWishlist(product)
      success('Agregado a favoritos', `${product.name} ha sido agregado a tus favoritos`)
    }
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleToggleWishlist}
      className={`${sizes[size]} ${className} rounded-full border-2 transition-all duration-200 flex items-center justify-center ${
        isInWishlist
          ? 'bg-red-500 border-red-500 text-white shadow-lg'
          : 'bg-white border-gray-300 text-gray-600 hover:border-red-400 hover:text-red-500 shadow-md'
      }`}
      aria-label={isInWishlist ? 'Remover de favoritos' : 'Agregar a favoritos'}
    >
      <motion.div
        animate={isInWishlist ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <Heart 
          className={`${iconSizes[size]} transition-all duration-200 ${
            isInWishlist ? 'fill-current' : ''
          }`}
        />
      </motion.div>
    </motion.button>
  )
}
