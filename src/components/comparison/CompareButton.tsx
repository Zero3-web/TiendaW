'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GitCompare } from 'lucide-react'
import { useComparisonStore } from '@/store/comparisonStore'
import { Product } from '@/store/cartStore'
import { useToast } from '@/components/ui/Toast'

interface CompareButtonProps {
  product: Product
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function CompareButton({ product, size = 'md', className = '' }: CompareButtonProps) {
  const { items, addToComparison, removeFromComparison, isInComparison } = useComparisonStore()
  const { addToast } = useToast()
  
  const isComparing = isInComparison(product.id)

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

  const handleToggleCompare = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isComparing) {
      removeFromComparison(product.id)
      addToast({
        type: 'info',
        title: 'Removido de comparación',
        description: `${product.name} ha sido removido de la comparación`,
        duration: 3000
      })
    } else {
      if (items.length >= 4) {
        addToast({
          type: 'warning',
          title: 'Límite alcanzado',
          description: 'Solo puedes comparar hasta 4 productos a la vez',
          duration: 3000
        })
        return
      }
      
      addToComparison(product)
      addToast({
        type: 'success',
        title: 'Agregado a comparación',
        description: `${product.name} ha sido agregado para comparar`,
        duration: 3000
      })
    }
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleToggleCompare}
      className={`${sizes[size]} ${className} rounded-full border-2 transition-all duration-200 flex items-center justify-center relative ${
        isComparing
          ? 'bg-blue-500 border-blue-500 text-white shadow-lg'
          : 'bg-white border-gray-300 text-gray-600 hover:border-blue-400 hover:text-blue-500 shadow-md'
      }`}
      aria-label={isComparing ? 'Remover de comparación' : 'Agregar a comparación'}
    >
      <motion.div
        animate={isComparing ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <GitCompare 
          className={`${iconSizes[size]} transition-all duration-200`}
        />
      </motion.div>

      {/* Contador de productos en comparación */}
      {items.length > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
        >
          {items.length}
        </motion.div>
      )}
    </motion.button>
  )
}
