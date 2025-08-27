'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Flame, Clock, Tag, TrendingDown, Star, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ProductCard } from '@/components/products/ProductCard'
import { mockProducts } from '@/data/products'
import { Badge } from '@/components/ui/Badge'

export default function DealsPage() {
  const [filterType, setFilterType] = useState<'all' | 'flash' | 'clearance' | 'bundle'>('all')

  // Crear ofertas ficticias basadas en productos existentes
  const deals = useMemo(() => {
    return mockProducts.map((product, index) => {
      const discountTypes = ['flash', 'clearance', 'bundle', 'regular']
      const discountType = discountTypes[index % discountTypes.length] as typeof filterType
      
      // Calcular descuentos ficticios
      const discountPercentages: Record<string, number[]> = {
        flash: [30, 40, 50], // Ofertas flash
        clearance: [20, 25, 30], // Liquidación
        bundle: [15, 20, 25], // Paquetes
        regular: [10, 15, 20] // Ofertas regulares
      }
      
      const percentages = discountPercentages[discountType] || discountPercentages.regular
      const discountPercent = percentages[index % percentages.length]
      const originalPrice = Math.round(product.price / (1 - discountPercent / 100))
      
      return {
        ...product,
        dealType: discountType,
        originalPrice,
        discountPercent,
        dealPrice: product.price,
        isHot: index < 3, // Primeros 3 como "hot deals"
        timeLeft: discountType === 'flash' ? 
          new Date(Date.now() + (Math.random() * 24 + 2) * 60 * 60 * 1000) : // 2-26 horas
          undefined,
        soldCount: Math.floor(Math.random() * 100) + 20,
        stockLimit: discountType === 'flash' ? Math.floor(Math.random() * 20) + 5 : undefined
      }
    })
  }, [])

  const filteredDeals = useMemo(() => {
    if (filterType === 'all') return deals
    return deals.filter(deal => deal.dealType === filterType)
  }, [deals, filterType])

  const formatTimeLeft = (endTime: Date) => {
    const now = new Date()
    const diff = endTime.getTime() - now.getTime()
    
    if (diff <= 0) return 'Expirado'
    
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    return `${minutes}m`
  }

  const getDealTypeInfo = (type: string) => {
    const types = {
      flash: { label: 'Oferta Flash', color: 'bg-red-500', icon: Flame },
      clearance: { label: 'Liquidación', color: 'bg-orange-500', icon: TrendingDown },
      bundle: { label: 'Paquete', color: 'bg-green-500', icon: Tag },
      regular: { label: 'Oferta', color: 'bg-blue-500', icon: Star }
    }
    return types[type as keyof typeof types] || types.regular
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Flame className="h-8 w-8 text-red-500 mr-3" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
              Ofertas Imperdibles
            </h1>
            <Flame className="h-8 w-8 text-red-500 ml-3" />
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre los mejores descuentos en tecnología. ¡Ofertas limitadas por tiempo!
          </p>
          
          {/* Hot Deals Counter */}
          <div className="mt-6 flex items-center justify-center space-x-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{deals.filter(d => d.dealType === 'flash').length}</div>
              <div className="text-sm text-gray-600">Ofertas Flash</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{deals.filter(d => d.dealType === 'clearance').length}</div>
              <div className="text-sm text-gray-600">Liquidación</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{deals.filter(d => d.dealType === 'bundle').length}</div>
              <div className="text-sm text-gray-600">Paquetes</div>
            </div>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-white rounded-full p-2 shadow-lg">
            {[
              { id: 'all', label: 'Todas', icon: Tag },
              { id: 'flash', label: 'Flash', icon: Flame },
              { id: 'clearance', label: 'Liquidación', icon: TrendingDown },
              { id: 'bundle', label: 'Paquetes', icon: Star }
            ].map((filter) => {
              const Icon = filter.icon
              return (
                <Button
                  key={filter.id}
                  variant={filterType === filter.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setFilterType(filter.id as 'all' | 'flash' | 'clearance' | 'bundle')}
                  className={`mr-2 last:mr-0 ${
                    filterType === filter.id 
                      ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {filter.label}
                </Button>
              )
            })}
          </div>
        </motion.div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDeals.map((deal, index) => {
            const dealInfo = getDealTypeInfo(deal.dealType)
            const DealIcon = dealInfo.icon

            return (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Card className="relative overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg bg-white group-hover:shadow-red-500/20">
                  {/* Deal Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <div className={`${dealInfo.color} text-white px-3 py-1 rounded-full text-xs font-bold flex items-center animate-pulse`}>
                      <DealIcon className="h-3 w-3 mr-1" />
                      -{deal.discountPercent}%
                    </div>
                  </div>

                  {/* Hot Deal Badge */}
                  {deal.isHot && (
                    <div className="absolute top-3 right-3 z-10">
                      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-bounce">
                        🔥 HOT
                      </div>
                    </div>
                  )}

                  {/* Flash Sale Timer */}
                  {deal.timeLeft && (
                    <div className="absolute top-12 left-3 z-10">
                      <div className="bg-black/80 text-white px-2 py-1 rounded-md text-xs flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {formatTimeLeft(deal.timeLeft)}
                      </div>
                    </div>
                  )}

                  <CardContent className="p-0">
                    {/* Product Image */}
                    <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                      <img
                        src={deal.image}
                        alt={deal.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Stock indicator for flash sales */}
                      {deal.stockLimit && (
                        <div className="absolute bottom-3 left-3 right-3">
                          <div className="bg-red-500/90 text-white px-2 py-1 rounded text-xs text-center">
                            ¡Solo {deal.stockLimit} disponibles!
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
                        {deal.name}
                      </h3>
                      
                      {/* Pricing */}
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg font-bold text-red-600">
                          S/ {deal.dealPrice.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          S/ {deal.originalPrice.toLocaleString()}
                        </span>
                      </div>

                      {/* Deal Type and Sales */}
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                        <span className="flex items-center">
                          <DealIcon className="h-3 w-3 mr-1" />
                          {dealInfo.label}
                        </span>
                        <span>{deal.soldCount} vendidos</span>
                      </div>

                      {/* Progress bar for hot deals */}
                      {deal.isHot && (
                        <div className="mb-3">
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Vendidos</span>
                            <span>{Math.round((deal.soldCount / (deal.soldCount + 30)) * 100)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full"
                              style={{ width: `${Math.round((deal.soldCount / (deal.soldCount + 30)) * 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      {/* Quick Actions */}
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                        >
                          Comprar Ahora
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-red-200 text-red-600 hover:bg-red-50"
                        >
                          Ver Más
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <Card className="max-w-lg mx-auto bg-gradient-to-r from-red-500 to-orange-500 text-white border-0">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">🔥 ¡No te pierdas ninguna oferta!</h3>
              <p className="text-red-100 mb-4">Suscríbete y sé el primero en conocer nuestras ofertas flash</p>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="flex-1 px-3 py-2 rounded-lg text-gray-900 placeholder-gray-500"
                />
                <Button className="bg-white text-red-600 hover:bg-gray-100">
                  Suscribirse
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
