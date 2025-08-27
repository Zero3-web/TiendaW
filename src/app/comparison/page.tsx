'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, X, ShoppingCart, Eye, Check, X as XIcon } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useComparisonStore } from '@/store/comparisonStore'
import { useCartStore, Product } from '@/store/cartStore'
import { useCommonToasts } from '@/components/ui/Toast'

export default function ComparisonPage() {
  const { items, removeFromComparison, clearComparison } = useComparisonStore()
  const { addItem } = useCartStore()
  const { addedToCart, info } = useCommonToasts()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12 sm:py-16"
          >
            <div className="bg-blue-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              <Eye className="h-12 w-12 text-blue-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              No hay productos para comparar
            </h1>
            <p className="text-gray-600 mb-8 text-sm sm:text-base">
              Agrega productos a la comparación desde las páginas de productos para ver sus diferencias aquí.
            </p>
            <Button size="lg" asChild>
              <Link href="/products">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Explorar Productos
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    )
  }

  const handleAddToCart = (product: Product) => {
    addItem(product)
    addedToCart(product.name)
  }

  const handleRemoveProduct = (productId: string) => {
    removeFromComparison(productId)
    info('Producto removido', 'El producto ha sido removido de la comparación')
  }

  // Obtener todas las características únicas
  const getAllFeatures = () => {
    const features = new Set<string>()
    items.forEach(product => {
      // Características ficticias basadas en el tipo de producto
      if (product.category === 'Smartphones') {
        features.add('Pantalla')
        features.add('Procesador')
        features.add('Cámara')
        features.add('Batería')
        features.add('Almacenamiento')
        features.add('Sistema Operativo')
        features.add('5G')
        features.add('Resistencia al agua')
      } else if (product.category === 'Laptops') {
        features.add('Procesador')
        features.add('RAM')
        features.add('Almacenamiento')
        features.add('Pantalla')
        features.add('Tarjeta Gráfica')
        features.add('Batería')
        features.add('Sistema Operativo')
        features.add('Peso')
      }
      // Agrega más categorías según sea necesario
    })
    return Array.from(features)
  }

  // Obtener valores de características ficticias
  const getFeatureValue = (product: Product, feature: string) => {
    // Valores ficticios para demostración
    const mockSpecs: { [key: string]: { [key: string]: string | number | boolean } } = {
      '1': { // iPhone
        'Pantalla': '6.1" Super Retina XDR',
        'Procesador': 'A17 Pro',
        'Cámara': '48MP Principal + 12MP Ultra Wide',
        'Batería': '3349 mAh',
        'Almacenamiento': '128GB',
        'Sistema Operativo': 'iOS 17',
        '5G': true,
        'Resistencia al agua': 'IP68'
      },
      '2': { // MacBook Pro
        'Procesador': 'Apple M3 Pro',
        'RAM': '18GB Unified Memory',
        'Almacenamiento': '512GB SSD',
        'Pantalla': '14" Liquid Retina XDR',
        'Tarjeta Gráfica': 'GPU integrada 18-core',
        'Batería': 'Hasta 18 horas',
        'Sistema Operativo': 'macOS Sonoma',
        'Peso': '1.6 kg'
      }
      // Agrega más productos según sea necesario
    }

    const specs = mockSpecs[product.id]
    if (specs && feature in specs) {
      return specs[feature]
    }
    return 'N/A'
  }

  const features = getAllFeatures()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link 
            href="/products" 
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a Productos
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                Comparar Productos
              </h1>
              <p className="text-gray-600 mt-2">
                Comparando {items.length} {items.length === 1 ? 'producto' : 'productos'}
              </p>
            </div>
            {items.length > 1 && (
              <Button
                variant="outline"
                onClick={clearComparison}
                className="text-red-600 hover:text-red-700"
              >
                <X className="h-4 w-4 mr-2" />
                Limpiar Todo
              </Button>
            )}
          </div>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-6 bg-gray-50 min-w-[200px]">
                        <span className="text-lg font-semibold">Características</span>
                      </th>
                      {items.map((product) => (
                        <th key={product.id} className="text-center p-6 bg-gray-50 min-w-[280px]">
                          <div className="space-y-4">
                            <div className="relative">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveProduct(product.id)}
                                className="absolute -top-2 -right-2 h-6 w-6 p-0 text-red-500 hover:text-red-700"
                              >
                                <XIcon className="h-4 w-4" />
                              </Button>
                              <div className="relative w-24 h-24 mx-auto rounded-lg overflow-hidden bg-white">
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            </div>
                            <div>
                              <h3 className="font-semibold text-sm line-clamp-2">
                                {product.name}
                              </h3>
                              <p className="text-2xl font-bold text-blue-600 mt-2">
                                S/ {product.price.toLocaleString()}
                              </p>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => handleAddToCart(product)}
                              className="w-full"
                            >
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Agregar al Carrito
                            </Button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {/* Precio */}
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-6 font-medium text-gray-900">Precio</td>
                      {items.map((product) => (
                        <td key={product.id} className="p-6 text-center">
                          <span className="text-2xl font-bold text-blue-600">
                            S/ {product.price.toLocaleString()}
                          </span>
                        </td>
                      ))}
                    </tr>

                    {/* Categoría */}
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-6 font-medium text-gray-900">Categoría</td>
                      {items.map((product) => (
                        <td key={product.id} className="p-6 text-center">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                            {product.category}
                          </span>
                        </td>
                      ))}
                    </tr>

                    {/* Stock */}
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-6 font-medium text-gray-900">Disponibilidad</td>
                      {items.map((product) => (
                        <td key={product.id} className="p-6 text-center">
                          {product.stock && product.stock > 0 ? (
                            <span className="inline-flex items-center text-green-600">
                              <Check className="h-4 w-4 mr-1" />
                              En Stock ({product.stock})
                            </span>
                          ) : (
                            <span className="inline-flex items-center text-red-600">
                              <XIcon className="h-4 w-4 mr-1" />
                              Agotado
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    {/* Características técnicas */}
                    {features.map((feature) => (
                      <tr key={feature} className="border-b hover:bg-gray-50">
                        <td className="p-6 font-medium text-gray-900">{feature}</td>
                        {items.map((product) => (
                          <td key={product.id} className="p-6 text-center">
                            {typeof getFeatureValue(product, feature) === 'boolean' ? (
                              getFeatureValue(product, feature) ? (
                                <Check className="h-5 w-5 text-green-600 mx-auto" />
                              ) : (
                                <XIcon className="h-5 w-5 text-red-600 mx-auto" />
                              )
                            ) : (
                              <span>{getFeatureValue(product, feature)}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center"
        >
          <div className="flex justify-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="/products">
                Agregar Más Productos
              </Link>
            </Button>
            <Button
              onClick={() => {
                items.forEach(product => handleAddToCart(product))
                info('Productos agregados', 'Todos los productos han sido agregados al carrito')
              }}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Agregar Todos al Carrito
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
