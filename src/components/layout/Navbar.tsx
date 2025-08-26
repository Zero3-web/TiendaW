'use client'

import Link from 'next/link'
import { ShoppingCart, User, Menu, X, Search, Heart, LogOut, Settings, ChevronDown, GitCompare } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useComparisonStore } from '@/store/comparisonStore'
import { Button } from '@/components/ui/button'
import { SearchBar } from '@/components/ui/SearchBar'
import { AnnouncementBar } from './AnnouncementBar'
import { AuthModal } from '@/components/auth/AuthModal'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login')
  const [showUserDropdown, setShowUserDropdown] = useState(false)
  
  const { getTotalItems } = useCartStore()
  const { user, isAuthenticated, logout } = useAuthStore()
  const { getTotalItems: getWishlistTotal } = useWishlistStore()
  const { items: comparisonItems } = useComparisonStore()
  
  const totalItems = getTotalItems()
  const wishlistItems = getWishlistTotal()
  const comparisonCount = comparisonItems.length
  const dropdownRef = useRef<HTMLDivElement>(null)

  const navigation = [
    { name: 'Inicio', href: '/' },
    { name: 'Productos', href: '/products' },
    { name: 'Ofertas', href: '/deals' },
    { name: 'Contacto', href: '/contact' },
  ]

  const handleAuthClick = (tab: 'login' | 'register') => {
    setAuthModalTab(tab)
    setShowAuthModal(true)
  }

  const handleLogout = () => {
    logout()
    setShowUserDropdown(false)
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowUserDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className="sticky top-0 z-50">
      {/* Announcement Bar */}
      <AnnouncementBar />
      
      {/* Main Navbar */}
      <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {!isSearchOpen ? (
              <>
                {/* Logo */}
                <div className="flex-shrink-0">
                  <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    TechStore
                  </Link>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex flex-1 justify-center">
                  <div className="flex items-center space-x-8">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                    
                    {/* Centered Search Button */}
                    <motion.button
                      onClick={() => setIsSearchOpen(true)}
                      className="flex items-center px-4 py-2 text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all duration-200 hover:shadow-md"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Search className="h-4 w-4 mr-2" />
                      <span className="text-sm">Buscar...</span>
                    </motion.button>
                  </div>
                </div>

                {/* Right side - Search, Wishlist, Cart and Auth */}
                <div className="hidden md:flex items-center space-x-2">
                  {/* Wishlist Button (only when authenticated) */}
                  {isAuthenticated && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-600 hover:text-gray-900 relative"
                      asChild
                    >
                      <Link href="/profile?tab=wishlist">
                        <Heart className="h-5 w-5" />
                        {wishlistItems > 0 && (
                          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                            {wishlistItems}
                          </span>
                        )}
                      </Link>
                    </Button>
                  )}

                  {/* Comparison Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-600 hover:text-gray-900 relative"
                    asChild
                  >
                    <Link href="/comparison">
                      <GitCompare className="h-5 w-5" />
                      {comparisonCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                          {comparisonCount}
                        </span>
                      )}
                    </Link>
                  </Button>

                  {/* Cart Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-600 hover:text-gray-900 relative"
                    asChild
                  >
                    <Link href="/cart">
                      <ShoppingCart className="h-5 w-5" />
                      {totalItems > 0 && (
                        <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                          {totalItems}
                        </span>
                      )}
                    </Link>
                  </Button>

                  {/* Auth Section */}
                  {isAuthenticated ? (
                    <div className="relative" ref={dropdownRef}>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowUserDropdown(!showUserDropdown)}
                        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
                      >
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {user?.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="hidden lg:block">{user?.name}</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>

                      {/* User Dropdown */}
                      {showUserDropdown && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                          <Link
                            href="/profile"
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => setShowUserDropdown(false)}
                          >
                            <User className="h-4 w-4 mr-2" />
                            Mi Perfil
                          </Link>
                          <Link
                            href="/profile?tab=orders"
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => setShowUserDropdown(false)}
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Mis Pedidos
                          </Link>
                          <Link
                            href="/profile?tab=wishlist"
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => setShowUserDropdown(false)}
                          >
                            <Heart className="h-4 w-4 mr-2" />
                            Favoritos
                          </Link>
                          <Link
                            href="/profile?tab=settings"
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => setShowUserDropdown(false)}
                          >
                            <Settings className="h-4 w-4 mr-2" />
                            Configuración
                          </Link>
                          <hr className="my-2" />
                          <button
                            onClick={handleLogout}
                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                          >
                            <LogOut className="h-4 w-4 mr-2" />
                            Cerrar Sesión
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleAuthClick('login')}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <User className="h-5 w-5" />
                    </Button>
                  )}
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsMenuOpen(true)}
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </div>
              </>
            ) : (
              /* Search Mode - Full Width with Animation */
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="flex items-center w-full space-x-4"
                >
                  <div className="flex-shrink-0">
                    <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      TechStore
                    </Link>
                  </div>
                  
                  <div className="flex-1 max-w-3xl mx-auto">
                    <SearchBar 
                      onClose={() => setIsSearchOpen(false)}
                      className="w-full"
                    />
                  </div>

                  <motion.button
                    onClick={() => setIsSearchOpen(false)}
                    className="flex-shrink-0 p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.button>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="fixed inset-0 z-50 bg-white">
              <div className="flex items-center justify-between p-4 border-b">
                <Link href="/" className="text-xl font-bold text-blue-600">
                  TechStore
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>
              
              <div className="px-4 py-6 space-y-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                <hr className="my-4" />
                
                {isAuthenticated ? (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 px-3 py-2">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {user?.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium">{user?.name}</p>
                        <p className="text-sm text-gray-600">{user?.email}</p>
                      </div>
                    </div>
                    
                    <Link
                      href="/profile"
                      className="flex items-center px-3 py-2 text-gray-700"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <User className="h-5 w-5 mr-3" />
                      Mi Perfil
                    </Link>
                    
                    <Link
                      href="/profile?tab=wishlist"
                      className="flex items-center px-3 py-2 text-gray-700"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Heart className="h-5 w-5 mr-3" />
                      Favoritos ({wishlistItems})
                    </Link>
                    
                    <Link
                      href="/cart"
                      className="flex items-center px-3 py-2 text-gray-700"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <ShoppingCart className="h-5 w-5 mr-3" />
                      Carrito ({totalItems})
                    </Link>
                    
                    <button
                      onClick={() => {
                        handleLogout()
                        setIsMenuOpen(false)
                      }}
                      className="flex items-center w-full px-3 py-2 text-red-600"
                    >
                      <LogOut className="h-5 w-5 mr-3" />
                      Cerrar Sesión
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        handleAuthClick('login')
                        setIsMenuOpen(false)
                      }}
                    >
                      Iniciar Sesión
                    </Button>
                    <Button
                      className="w-full"
                      onClick={() => {
                        handleAuthClick('register')
                        setIsMenuOpen(false)
                      }}
                    >
                      Registrarse
                    </Button>
                    
                    <Link
                      href="/cart"
                      className="flex items-center justify-center w-full px-3 py-2 border border-gray-300 rounded-md text-gray-700"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      Carrito ({totalItems})
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialTab={authModalTab}
      />
    </div>
  )
}
