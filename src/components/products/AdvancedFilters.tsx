'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, X, ChevronDown, Star, DollarSign, Smartphone, Laptop, Headphones, Watch, GamepadIcon, Monitor } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/Badge'

export interface FilterOptions {
  categories: string[]
  priceRange: [number, number]
  rating: number
  brands: string[]
  features: string[]
  inStock: boolean
  onSale: boolean
}

interface AdvancedFiltersProps {
  isOpen: boolean
  onClose: () => void
  filters: FilterOptions
  onFiltersChange: (filters: FilterOptions) => void
  onClearFilters: () => void
}

const categoryIcons = {
  'Smartphones': Smartphone,
  'Laptops': Laptop,
  'Audio': Headphones,
  'Wearables': Watch,
  'Gaming': GamepadIcon,
  'Monitores': Monitor
}

const categories = [
  { id: 'smartphones', name: 'Smartphones', icon: Smartphone, color: 'text-blue-600' },
  { id: 'laptops', name: 'Laptops', icon: Laptop, color: 'text-green-600' },
  { id: 'audio', name: 'Audio', icon: Headphones, color: 'text-purple-600' },
  { id: 'wearables', name: 'Wearables', icon: Watch, color: 'text-pink-600' },
  { id: 'gaming', name: 'Gaming', icon: GamepadIcon, color: 'text-red-600' },
  { id: 'monitores', name: 'Monitores', icon: Monitor, color: 'text-indigo-600' }
]

const brands = [
  'Apple', 'Samsung', 'Xiaomi', 'Huawei', 'LG', 'Sony', 
  'Dell', 'HP', 'Asus', 'Lenovo', 'Acer', 'MSI',
  'Nintendo', 'Microsoft', 'Google', 'OnePlus', 'Realme', 'Oppo'
]

const features = [
  'Wireless', '5G', 'Bluetooth', 'USB-C', 'Fast Charging',
  'Water Resistant', 'Noise Cancelling', '4K', 'HDR', 
  'Fingerprint', 'Face ID', 'Retina Display'
]

const priceRanges = [
  { label: 'Menos de S/ 500', min: 0, max: 500 },
  { label: 'S/ 500 - S/ 1,500', min: 500, max: 1500 },
  { label: 'S/ 1,500 - S/ 2,500', min: 1500, max: 2500 },
  { label: 'S/ 2,500 - S/ 4,000', min: 2500, max: 4000 },
  { label: 'S/ 4,000 - S/ 6,000', min: 4000, max: 6000 },
  { label: 'Más de S/ 6,000', min: 6000, max: 15000 }
]

export function AdvancedFilters({ isOpen, onClose, filters, onFiltersChange, onClearFilters }: AdvancedFiltersProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(['categories', 'price'])

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter(c => c !== categoryId)
      : [...filters.categories, categoryId]
    
    onFiltersChange({ ...filters, categories: newCategories })
  }

  const handleBrandToggle = (brand: string) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand]
    
    onFiltersChange({ ...filters, brands: newBrands })
  }

  const handleFeatureToggle = (feature: string) => {
    const newFeatures = filters.features.includes(feature)
      ? filters.features.filter(f => f !== feature)
      : [...filters.features, feature]
    
    onFiltersChange({ ...filters, features: newFeatures })
  }

  const handlePriceRangeSelect = (min: number, max: number) => {
    onFiltersChange({ ...filters, priceRange: [min, max] })
  }

  const handleRatingChange = (rating: number) => {
    onFiltersChange({ ...filters, rating })
  }

  const getActiveFiltersCount = () => {
    let count = 0
    if (filters.categories.length > 0) count += filters.categories.length
    if (filters.brands.length > 0) count += filters.brands.length
    if (filters.features.length > 0) count += filters.features.length
    if (filters.rating > 0) count += 1
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 15000) count += 1
    if (filters.inStock) count += 1
    if (filters.onSale) count += 1
    return count
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl mt-8 mb-8"
        >
          <Card className="shadow-2xl border-0">
            <div className="sticky top-0 bg-white border-b border-gray-200 rounded-t-lg">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center space-x-3">
                  <Filter className="h-6 w-6 text-blue-600" />
                  <h2 className="text-2xl font-bold">Filtros Avanzados</h2>
                  {getActiveFiltersCount() > 0 && (
                    <Badge variant="secondary">
                      {getActiveFiltersCount()} filtros activos
                    </Badge>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onClearFilters}
                    disabled={getActiveFiltersCount() === 0}
                  >
                    Limpiar todo
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>

            <CardContent className="p-6 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Categories */}
                  <div>
                    <button
                      onClick={() => toggleSection('categories')}
                      className="flex items-center justify-between w-full text-left text-lg font-semibold mb-4 hover:text-blue-600 transition-colors"
                    >
                      <span>Categorías</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.includes('categories') ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {expandedSections.includes('categories') && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="grid grid-cols-2 gap-3"
                        >
                          {categories.map((category) => {
                            const Icon = category.icon
                            const isSelected = filters.categories.includes(category.id)
                            
                            return (
                              <button
                                key={category.id}
                                onClick={() => handleCategoryToggle(category.id)}
                                className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
                                  isSelected
                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                              >
                                <Icon className={`h-5 w-5 ${isSelected ? 'text-blue-600' : category.color}`} />
                                <span className="font-medium">{category.name}</span>
                              </button>
                            )
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Price Range */}
                  <div>
                    <button
                      onClick={() => toggleSection('price')}
                      className="flex items-center justify-between w-full text-left text-lg font-semibold mb-4 hover:text-blue-600 transition-colors"
                    >
                      <span>Rango de Precio</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.includes('price') ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {expandedSections.includes('price') && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-2"
                        >
                          {priceRanges.map((range) => {
                            const isSelected = filters.priceRange[0] === range.min && filters.priceRange[1] === range.max
                            
                            return (
                              <button
                                key={range.label}
                                onClick={() => handlePriceRangeSelect(range.min, range.max)}
                                className={`flex items-center justify-between w-full p-3 rounded-lg border transition-all ${
                                  isSelected
                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                              >
                                <span>{range.label}</span>
                                <span className="text-blue-600 font-medium">S/</span>
                              </button>
                            )
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Rating */}
                  <div>
                    <button
                      onClick={() => toggleSection('rating')}
                      className="flex items-center justify-between w-full text-left text-lg font-semibold mb-4 hover:text-blue-600 transition-colors"
                    >
                      <span>Calificación Mínima</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.includes('rating') ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {expandedSections.includes('rating') && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-2"
                        >
                          {[4, 3, 2, 1].map((rating) => (
                            <button
                              key={rating}
                              onClick={() => handleRatingChange(rating)}
                              className={`flex items-center space-x-2 w-full p-3 rounded-lg border transition-all ${
                                filters.rating === rating
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span>y más</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Brands */}
                  <div>
                    <button
                      onClick={() => toggleSection('brands')}
                      className="flex items-center justify-between w-full text-left text-lg font-semibold mb-4 hover:text-blue-600 transition-colors"
                    >
                      <span>Marcas</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.includes('brands') ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {expandedSections.includes('brands') && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="grid grid-cols-2 gap-2"
                        >
                          {brands.map((brand) => {
                            const isSelected = filters.brands.includes(brand)
                            
                            return (
                              <button
                                key={brand}
                                onClick={() => handleBrandToggle(brand)}
                                className={`p-2 text-sm rounded-lg border transition-all ${
                                  isSelected
                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                              >
                                {brand}
                              </button>
                            )
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Features */}
                  <div>
                    <button
                      onClick={() => toggleSection('features')}
                      className="flex items-center justify-between w-full text-left text-lg font-semibold mb-4 hover:text-blue-600 transition-colors"
                    >
                      <span>Características</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.includes('features') ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {expandedSections.includes('features') && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="flex flex-wrap gap-2"
                        >
                          {features.map((feature) => {
                            const isSelected = filters.features.includes(feature)
                            
                            return (
                              <button
                                key={feature}
                                onClick={() => handleFeatureToggle(feature)}
                                className={`px-3 py-1 text-sm rounded-full border transition-all ${
                                  isSelected
                                    ? 'border-blue-500 bg-blue-500 text-white'
                                    : 'border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                                }`}
                              >
                                {feature}
                              </button>
                            )
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Quick Filters */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Filtros Rápidos</h3>
                    <div className="space-y-3">
                      <button
                        onClick={() => onFiltersChange({ ...filters, inStock: !filters.inStock })}
                        className={`flex items-center justify-between w-full p-3 rounded-lg border transition-all ${
                          filters.inStock
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <span>Solo en stock</span>
                        <div className={`w-4 h-4 rounded-full ${filters.inStock ? 'bg-green-500' : 'bg-gray-300'}`} />
                      </button>
                      
                      <button
                        onClick={() => onFiltersChange({ ...filters, onSale: !filters.onSale })}
                        className={`flex items-center justify-between w-full p-3 rounded-lg border transition-all ${
                          filters.onSale
                            ? 'border-red-500 bg-red-50 text-red-700'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <span>En oferta</span>
                        <div className={`w-4 h-4 rounded-full ${filters.onSale ? 'bg-red-500' : 'bg-gray-300'}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>

            <div className="sticky bottom-0 bg-white border-t border-gray-200 rounded-b-lg p-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  {getActiveFiltersCount() > 0 ? (
                    <span>{getActiveFiltersCount()} filtros aplicados</span>
                  ) : (
                    <span>No hay filtros aplicados</span>
                  )}
                </div>
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={onClose}>
                    Cancelar
                  </Button>
                  <Button onClick={onClose}>
                    Aplicar Filtros
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
