'use client'

import { useState } from 'react'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import Link from 'next/link'
import { ShoppingCart, Star, Eye } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Product, useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { QuickView } from './QuickView'
import { WishlistButton } from '@/components/wishlist/WishlistButton'
import { CompareButton } from '@/components/comparison/CompareButton'
import { useCommonToasts } from '@/components/ui/Toast'

interface ProductCardProps {
  product: Product
  priority?: boolean
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const [showQuickView, setShowQuickView] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const { addedToCart } = useCommonToasts()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
    addedToCart(product.name)
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setShowQuickView(true)
  }

  const getDiscountPercentage = () => {
    if (product.id === '1') return 17 // iPhone con descuento
    if (product.id === '3') return 15 // AirPods con descuento
    if (product.id === '8') return 12 // Nintendo Switch con descuento
    return null
  }

  const getOriginalPrice = () => {
    const discount = getDiscountPercentage()
    if (discount) {
      return Math.round(product.price / (1 - discount / 100))
    }
    return null
  }

  const isOnSale = getDiscountPercentage() !== null

  return (
    <>
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="h-full group"
      >
        <Card className="h-full flex flex-col overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg bg-white group-hover:shadow-blue-500/10 relative">
          <Link href={`/product/${product.id}`} className="flex-1 flex flex-col">
            <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
              <OptimizedImage
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                priority={priority}
                onLoad={() => setImageLoaded(true)}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Quick view, wishlist and comparison buttons on hover */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 space-y-2">
                <WishlistButton 
                  product={product} 
                  size="md"
                  className="backdrop-blur-sm shadow-lg hover:shadow-xl"
                />
                <CompareButton 
                  product={product} 
                  size="md"
                  className="backdrop-blur-sm shadow-lg hover:shadow-xl"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleQuickView}
                  className="w-10 h-10 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Eye className="h-4 w-4 text-gray-600" />
                </Button>
              </div>

              {/* Sale badge */}
              {isOnSale && (
                <div className="absolute top-3 left-3">
                  <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                    -{getDiscountPercentage()}%
                  </div>
                </div>
              )}

              {/* Stock indicator */}
              {product.stock && product.stock < 10 && (
                <div className="absolute bottom-3 left-3">
                  <div className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs animate-pulse">
                    ¡Solo {product.stock} disponibles!
                  </div>
                </div>
              )}

              {/* Quick add to cart on hover */}
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <Button
                  size="sm"
                  onClick={handleAddToCart}
                  variant="elegant"
                  className="shadow-lg hover:shadow-xl transition-all duration-300 group/btn"
                >
                  <ShoppingCart className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                  <span className="hidden sm:inline">Agregar</span>
                  <span className="sm:hidden">+</span>
                </Button>
              </div>
            </div>

            <CardContent className="flex-1 p-4 sm:p-5">
              <h3 className="font-bold text-base sm:text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {product.name}
              </h3>

              {product.description && (
                <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>
              )}

              <div className="flex items-center space-x-1 mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 sm:h-4 sm:w-4 ${
                      i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-xs sm:text-sm text-gray-500 ml-2 font-medium">4.0 (24)</span>
              </div>

              <div className="flex items-baseline space-x-2 mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl font-bold text-blue-600">
                  ${product.price.toLocaleString()}
                </span>
                {isOnSale && getOriginalPrice() && (
                  <span className="text-base sm:text-lg text-gray-400 line-through">
                    ${getOriginalPrice()?.toLocaleString()}
                  </span>
                )}
              </div>
            </CardContent>
          </Link>

          <CardFooter className="p-4 sm:p-5 pt-0">
            <Button 
              onClick={handleAddToCart}
              variant="elegant"
              className="w-full text-white shadow-lg hover:shadow-xl transition-all duration-300 group/footer"
              size="lg"
            >
              <ShoppingCart className="h-4 w-4 mr-2 group-hover/footer:scale-110 transition-transform" />
              <span className="hidden sm:inline">Agregar al Carrito</span>
              <span className="sm:hidden">Agregar</span>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>

      <QuickView 
        product={product}
        isOpen={showQuickView}
        onClose={() => setShowQuickView(false)}
      />
    </>
  )
}
