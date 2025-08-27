'use client'

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'

// Debounce hook
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

// Throttle hook
export function useThrottle<T>(value: T, limit: number): T {
  const [throttledValue, setThrottledValue] = useState<T>(value)
  const lastRan = useRef<number>(Date.now())

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRan.current >= limit) {
        setThrottledValue(value)
        lastRan.current = Date.now()
      }
    }, limit - (Date.now() - lastRan.current))

    return () => {
      clearTimeout(handler)
    }
  }, [value, limit])

  return throttledValue
}

// Optimized search hook with caching
export function useOptimizedSearch<T>(
  items: T[],
  searchFields: (keyof T)[],
  searchTerm: string,
  options: {
    debounceMs?: number
    caseSensitive?: boolean
    exactMatch?: boolean
    maxResults?: number
  } = {}
) {
  const {
    debounceMs = 300,
    caseSensitive = false,
    exactMatch = false,
    maxResults = Infinity
  } = options

  const debouncedSearchTerm = useDebounce(searchTerm, debounceMs)
  const cacheRef = useRef<Map<string, T[]>>(new Map())

  const searchResults = useMemo(() => {
    if (!debouncedSearchTerm.trim()) {
      return items.slice(0, maxResults)
    }

    const cacheKey = `${debouncedSearchTerm}-${caseSensitive}-${exactMatch}-${searchFields.join(',')}`
    
    if (cacheRef.current.has(cacheKey)) {
      return cacheRef.current.get(cacheKey)!.slice(0, maxResults)
    }

    const searchTermLower = caseSensitive ? debouncedSearchTerm : debouncedSearchTerm.toLowerCase()
    
    const filtered = items.filter(item => {
      return searchFields.some(field => {
        const fieldValue = String(item[field] || '')
        const compareValue = caseSensitive ? fieldValue : fieldValue.toLowerCase()
        
        if (exactMatch) {
          return compareValue === searchTermLower
        }
        
        return compareValue.includes(searchTermLower)
      })
    })

    // Cache the result
    cacheRef.current.set(cacheKey, filtered)
    
    // Limit cache size
    if (cacheRef.current.size > 50) {
      const firstKey = cacheRef.current.keys().next().value
      if (typeof firstKey === 'string') {
        cacheRef.current.delete(firstKey)
      }
    }

    return filtered.slice(0, maxResults)
  }, [items, debouncedSearchTerm, searchFields, caseSensitive, exactMatch, maxResults])

  return {
    results: searchResults,
    isSearching: searchTerm !== debouncedSearchTerm,
    totalResults: searchResults.length
  }
}

// Intersection Observer hook for lazy loading
export function useIntersectionObserver(
  callback: (entries: IntersectionObserverEntry[]) => void,
  options: IntersectionObserverInit = {}
) {
  const [elements, setElements] = useState<Element[]>([])
  const observer = useRef<IntersectionObserver | null>(null)

  const observe = useCallback((element: Element) => {
    setElements(prev => [...prev, element])
  }, [])

  const unobserve = useCallback((element: Element) => {
    setElements(prev => prev.filter(el => el !== element))
  }, [])

  useEffect(() => {
    if ('IntersectionObserver' in window) {
      observer.current = new IntersectionObserver(callback, {
        rootMargin: '50px',
        threshold: 0.1,
        ...options
      })

      elements.forEach(element => {
        if (observer.current) {
          observer.current.observe(element)
        }
      })

      return () => {
        if (observer.current) {
          observer.current.disconnect()
        }
      }
    }
  }, [elements, callback, options])

  return { observe, unobserve }
}

// Performance monitoring hook
export function usePerformanceMonitor(componentName: string) {
  const renderStartTime = useRef<number>(performance.now())
  const renderCount = useRef<number>(0)

  useEffect(() => {
    renderCount.current += 1
    const renderTime = performance.now() - renderStartTime.current
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${componentName} render #${renderCount.current}: ${renderTime.toFixed(2)}ms`)
    }
    
    renderStartTime.current = performance.now()
  })

  const measureOperation = useCallback((operationName: string, fn: () => void) => {
    const start = performance.now()
    fn()
    const end = performance.now()
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${componentName}.${operationName}: ${(end - start).toFixed(2)}ms`)
    }
  }, [componentName])

  return { measureOperation }
}

// Memoization helper
export function useMemoizedCallback<T extends (...args: unknown[]) => unknown>(
  callback: T,
  deps: React.DependencyList
): T {
  return useCallback(callback, deps)
}

// Deep comparison hook
export function useDeepCompareMemo<T>(
  value: T,
  compare?: (a: T, b: T) => boolean
): T {
  const ref = useRef<T>(value)
  const compareRef = useRef<typeof compare>(compare)

  if (compare) {
    if (!compare(value, ref.current)) {
      ref.current = value
    }
  } else {
    // Default deep comparison
    if (JSON.stringify(value) !== JSON.stringify(ref.current)) {
      ref.current = value
    }
  }

  return ref.current
}
