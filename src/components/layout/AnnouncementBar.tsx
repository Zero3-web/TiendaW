'use client'

import { useState, useEffect } from 'react'
import { X, Percent, Truck, Gift } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const announcements = [
  {
    id: 1,
    icon: Percent,
    text: "¡50% OFF en toda la tienda! Código: TECH50",
    bgColor: "bg-gradient-to-r from-red-500 to-pink-500",
    textColor: "text-white"
  },
  {
    id: 2,
    icon: Truck,
    text: "🚚 Envío GRATIS en compras +$100 | Entrega en 24-48hrs",
    bgColor: "bg-gradient-to-r from-blue-500 to-cyan-500",
    textColor: "text-white"
  },
  {
    id: 3,
    icon: Gift,
    text: "🎁 Compra 2 productos y llévate 1 GRATIS",
    bgColor: "bg-gradient-to-r from-purple-500 to-indigo-500",
    textColor: "text-white"
  }
]

export function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  if (!isVisible) return null

  const currentAnnouncement = announcements[currentIndex]
  const Icon = currentAnnouncement.icon

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className={`${currentAnnouncement.bgColor} ${currentAnnouncement.textColor} py-2 px-4 relative overflow-hidden`}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1 left-10 w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-3 right-20 w-1 h-1 bg-white rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-1 left-1/3 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-500"></div>
          <div className="absolute bottom-2 right-10 w-2 h-2 bg-white rounded-full animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto flex items-center justify-center relative">
          <motion.div
            key={currentIndex}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-sm md:text-base font-medium text-center"
          >
            <Icon className="h-4 w-4 md:h-5 md:w-5 shrink-0" />
            <span className="whitespace-nowrap overflow-hidden text-ellipsis">
              {currentAnnouncement.text}
            </span>
          </motion.div>

          {/* Close Button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-white/20 p-1 rounded-full transition-colors duration-200 group"
            aria-label="Cerrar anuncio"
          >
            <X className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
          </button>

          {/* Progress Indicators */}
          <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 flex gap-1">
            {announcements.map((_, index) => (
              <div
                key={index}
                className={`h-0.5 w-8 transition-colors duration-300 ${
                  index === currentIndex ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
