'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { mockProducts } from '@/data/products'
import { Product } from '@/store/cartStore'
import { useDebounce } from '@/lib/hooks'
import Link from 'next/link'
import Image from 'next/image'

interface SearchBarProps {
  onSearch?: (query: string) => void
  onClose?: () => void
  className?: string
}

export function SearchBar({ onSearch, onClose, className = '' }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [results, setResults] = useState<Product[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  
  // Debounce search query for better performance
  const debouncedQuery = useDebounce(query, 300)

  useEffect(() => {
    if (debouncedQuery.length > 0) {
      setIsSearching(true)
      const filtered = mockProducts.filter((product: Product) =>
        product.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        product.category?.toLowerCase().includes(debouncedQuery.toLowerCase())
      )
      setResults(filtered.slice(0, 6))
      setIsOpen(true)
      setIsSearching(false)
    } else {
      setResults([])
      setIsOpen(false)
      setIsSearching(false)
    }
  }, [debouncedQuery])

  // Set searching state when query changes
  useEffect(() => {
    if (query !== debouncedQuery && query.length > 0) {
      setIsSearching(true)
    }
  }, [query, debouncedQuery])

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSearch = (value: string) => {
    setQuery(value)
    onSearch?.(value)
  }

  const clearSearch = () => {
    setQuery('')
    setIsOpen(false)
    setIsSearching(false)
    onSearch?.('')
    onClose?.()
  }

  return (
    <div ref={searchRef} className={`relative w-full max-w-2xl ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar productos, categorías..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => query && setIsOpen(true)}
          className="w-full pl-10 pr-16 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 bg-white shadow-sm"
        />
        
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
          {isSearching && (
            <Loader2 className="h-4 w-4 text-gray-400 animate-spin" />
          )}
          
          {query && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearSearch}
              className="h-8 w-8 p-0 hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
          
          {onClose && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0 hover:bg-gray-100 text-gray-500"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Search Results Dropdown */}
      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl"
          >
            <div className="p-2">
              <div className="text-sm text-gray-500 px-3 py-2 border-b">
                {results.length} resultado{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''}
              </div>
              
              {results.map((product: Product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  onClick={() => setIsOpen(false)}
                  className="block"
                >
                  <motion.div
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    className="flex items-center space-x-3 p-3 rounded-lg transition-colors"
                  >
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900 truncate">
                        {product.name}
                      </h4>
                      <p className="text-sm text-gray-500 truncate">
                        {product.category}
                      </p>
                    </div>
                    <div className="text-sm font-medium text-blue-600">
                      S/ {product.price.toLocaleString()}
                    </div>
                  </motion.div>
                </Link>
              ))}
              
              {results.length === 6 && (
                <Link
                  href={`/products?search=${encodeURIComponent(query)}`}
                  onClick={() => setIsOpen(false)}
                  className="block"
                >
                  <motion.div
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    className="p-3 text-center text-sm text-blue-600 hover:text-blue-700 font-medium border-t"
                  >
                    Ver todos los resultados →
                  </motion.div>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* No Results */}
      <AnimatePresence>
        {isOpen && query.length > 0 && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl"
          >
            <div className="p-6 text-center">
              <Search className="h-8 w-8 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-500 mb-2">
                No se encontraron productos para &quot;{query}&quot;
              </p>
              <p className="text-xs text-gray-400">
                Intenta buscar con términos diferentes
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
