'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingCart, Star, Heart, Share2 } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useCartStore } from '@/store/cartStore'
import { Product } from '@/store/cartStore'
import { useCommonToasts } from '@/components/ui/Toast'

interface QuickViewProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export function QuickView({ product, isOpen, onClose }: QuickViewProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addItem } = useCartStore()
  const { addedToCart } = useCommonToasts()

  if (!product) return null

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
    addedToCart(product.name)
    onClose()
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.origin + `/product/${product.id}`
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.origin + `/product/${product.id}`)
      alert('Enlace copiado al portapapeles')
    }
  }

  // Mock images array (normalmente vendría del producto)
  const images = [
    product.image,
    product.image,
    product.image
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <Card className="border-0 shadow-none">
                <CardContent className="p-0">
                  {/* Header */}
                  <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-xl font-semibold">Vista Rápida</h2>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onClose}
                      className="rounded-full h-8 w-8 p-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
                    {/* Images */}
                    <div className="space-y-4">
                      <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                        <Image
                          src={images[selectedImage]}
                          alt={product.name}
                          width={400}
                          height={400}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Image thumbnails */}
                      <div className="flex space-x-2">
                        {images.map((image, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                              selectedImage === index 
                                ? 'border-blue-500' 
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <Image
                              src={image}
                              alt={`${product.name} ${index + 1}`}
                              width={64}
                              height={64}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-6">
                      {/* Title and Price */}
                      <div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                          {product.name}
                        </h1>
                        <div className="flex items-center space-x-4 mb-3">
                          <span className="text-3xl font-bold text-blue-600">
                            ${product.price.toLocaleString()}
                          </span>
                          <div className="flex items-center">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-600 ml-2">(4.2)</span>
                          </div>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Category */}
                      <div>
                        <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                          {product.category}
                        </span>
                      </div>

                      {/* Quantity Selector */}
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-gray-700">
                          Cantidad
                        </label>
                        <div className="flex items-center space-x-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            disabled={quantity <= 1}
                            className="h-9 w-9 p-0"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-12 text-center font-medium">{quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setQuantity(quantity + 1)}
                            className="h-9 w-9 p-0"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Stock Status */}
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        <span className="text-green-700 font-medium">En stock</span>
                        <span className="text-gray-600 ml-2">(12 disponibles)</span>
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-3">
                        <Button
                          onClick={handleAddToCart}
                          size="lg"
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                          <ShoppingCart className="h-5 w-5 mr-2" />
                          Agregar al Carrito - ${(product.price * quantity).toLocaleString()}
                        </Button>
                        
                        <div className="flex space-x-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setIsWishlisted(!isWishlisted)}
                            className="flex-1"
                          >
                            <Heart className={`h-4 w-4 mr-2 ${isWishlisted ? 'fill-current text-red-500' : ''}`} />
                            {isWishlisted ? 'En Lista' : 'Guardar'}
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleShare}
                            className="flex-1"
                          >
                            <Share2 className="h-4 w-4 mr-2" />
                            Compartir
                          </Button>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="space-y-3 pt-4 border-t">
                        <h3 className="font-medium text-gray-900">Características</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            Envío gratis en pedidos mayores a $100
                          </li>
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            Garantía de 2 años
                          </li>
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            Devolución gratuita en 30 días
                          </li>
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            Soporte técnico 24/7
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
