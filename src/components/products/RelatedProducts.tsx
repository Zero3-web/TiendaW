'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, Heart, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/store/cartStore'
import { useBrowsingHistoryStore } from '@/store/browsingHistoryStore'
import { mockProducts } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface RelatedProductsProps {
  currentProduct?: Product
  title?: string
  limit?: number
}

export function RelatedProducts({ currentProduct, title = "Productos Relacionados", limit = 4 }: RelatedProductsProps) {
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const { getRelatedProducts, history } = useBrowsingHistoryStore()

  useEffect(() => {
    let products: Product[]
    
    if (currentProduct) {
      // Obtener productos relacionados del historial
      const historyRelated = getRelatedProducts(currentProduct.id, limit)
      
      // Si no hay suficientes del historial, completar con productos de la misma categoría
      if (historyRelated.length < limit) {
        const categoryProducts = mockProducts
          .filter(product => 
            product.id !== currentProduct.id && 
            product.category === currentProduct.category &&
            !historyRelated.some(hp => hp.id === product.id)
          )
          .slice(0, limit - historyRelated.length)
        
        products = [...historyRelated, ...categoryProducts].slice(0, limit)
      } else {
        products = historyRelated
      }
    } else {
      // Si no hay producto actual, obtener sugerencias basadas en historial
      products = getRelatedProducts('', limit)
      
      // Si no hay historial, mostrar productos populares
      if (products.length === 0) {
        products = mockProducts.slice(0, limit)
      }
    }
    
    setRelatedProducts(products)
  }, [currentProduct, getRelatedProducts, limit])

  if (relatedProducts.length === 0) {
    return null
  }

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        {currentProduct ? (
          <Link 
            href={`/products?category=${currentProduct.category}`}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Ver más →
          </Link>
        ) : (
          <Link 
            href="/products"
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Ver todos →
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group"
          >
            <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md">
              <Link href={`/product/${product.id}`}>
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Overlay con acciones rápidas */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 flex space-x-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700"
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-blue-600">
                      S/ {product.price.toLocaleString()}
                    </span>
                    
                    {product.category && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Link>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// Componente para productos sugeridos basados en historial
export function SuggestedProducts({ title = "Basado en tu historial", limit = 6 }: { title?: string, limit?: number }) {
  const { getRecentItems } = useBrowsingHistoryStore()
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([])

  useEffect(() => {
    const recentItems = getRecentItems(10)
    
    if (recentItems.length > 0) {
      // Obtener categorías más vistas
      const categoryCount: { [key: string]: number } = {}
      recentItems.forEach(item => {
        const category = item.product.category || 'other'
        categoryCount[category] = (categoryCount[category] || 0) + 1
      })

      // Encontrar productos sugeridos de las categorías más vistas
      const topCategories = Object.keys(categoryCount)
        .sort((a, b) => categoryCount[b] - categoryCount[a])
        .slice(0, 3)

      const suggestions = mockProducts
        .filter(product => 
          topCategories.includes(product.category || 'other') &&
          !recentItems.some(item => item.product.id === product.id)
        )
        .slice(0, limit)

      setSuggestedProducts(suggestions)
    }
  }, [limit])

  if (suggestedProducts.length === 0) {
    return null
  }

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <Link 
          href="/products"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          Ver todo →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {suggestedProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            className="group"
          >
            <Link href={`/product/${product.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="relative aspect-square bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium text-xs mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-sm font-bold text-blue-600">
                    S/ {product.price.toLocaleString()}
                  </span>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
