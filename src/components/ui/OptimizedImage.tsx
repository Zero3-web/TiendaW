'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

interface OptimizedImageProps {
  src: string
  alt: string
  className?: string
  priority?: boolean
  loading?: 'lazy' | 'eager'
  sizes?: string
  onLoad?: () => void
  onError?: () => void
}

export function OptimizedImage({ 
  src, 
  alt, 
  className = '', 
  priority = false,
  loading = 'lazy',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  onLoad,
  onError
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isInView, setIsInView] = useState(priority)
  const imgRef = useRef<HTMLImageElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority) return

    if ('IntersectionObserver' in window) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsInView(true)
              if (observerRef.current && entry.target) {
                observerRef.current.unobserve(entry.target)
              }
            }
          })
        },
        {
          rootMargin: '50px'
        }
      )

      if (imgRef.current) {
        observerRef.current.observe(imgRef.current)
      }
    } else {
      // Fallback for browsers without IntersectionObserver
      setIsInView(true)
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [priority])

  const handleLoad = () => {
    setIsLoaded(true)
    onLoad?.()
  }

  const handleError = () => {
    setHasError(true)
    onError?.()
  }

  // Generate placeholder while loading
  const generatePlaceholder = () => {
    return `data:image/svg+xml;base64,${btoa(
      `<svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f3f4f6"/>
        <text x="50%" y="50%" font-family="Arial" font-size="16" fill="#9ca3af" text-anchor="middle" dy=".3em">
          Cargando...
        </text>
      </svg>`
    )}`
  }

  const errorPlaceholder = `data:image/svg+xml;base64,${btoa(
    `<svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#fee2e2"/>
      <text x="50%" y="50%" font-family="Arial" font-size="16" fill="#dc2626" text-anchor="middle" dy=".3em">
        Error al cargar
      </text>
    </svg>`
  )}`

  return (
    <div className={`relative overflow-hidden ${className}`} ref={imgRef}>
      {/* Skeleton loader */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
        </div>
      )}

      {/* Actual image */}
      {isInView && (
        <motion.img
          src={hasError ? errorPlaceholder : src}
          alt={alt}
          loading={loading}
          sizes={sizes}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={handleLoad}
          onError={handleError}
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Placeholder when not in view */}
      {!isInView && (
        <img
          src={generatePlaceholder()}
          alt=""
          className="w-full h-full object-cover"
        />
      )}
    </div>
  )
}

// Custom hook for image preloading
export function useImagePreload(urls: string[]) {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set())

  useEffect(() => {
    const loadImage = (url: string) => {
      return new Promise((resolve, reject) => {
        const img = new Image()
        img.onload = () => resolve(url)
        img.onerror = () => reject(url)
        img.src = url
      })
    }

    const preloadImages = async () => {
      const promises = urls.map(loadImage)
      
      try {
        const loaded = await Promise.allSettled(promises)
        const successful = loaded
          .filter((result): result is PromiseFulfilledResult<string> => result.status === 'fulfilled')
          .map(result => result.value)
        
        setLoadedImages(new Set(successful))
      } catch (error) {
        console.warn('Some images failed to preload:', error)
      }
    }

    if (urls.length > 0) {
      preloadImages()
    }
  }, [urls])

  return loadedImages
}
