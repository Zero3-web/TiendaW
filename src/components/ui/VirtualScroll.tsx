'use client'

import { useState, useEffect, useRef, useMemo } from 'react'

interface VirtualScrollProps<T> {
  items: T[]
  itemHeight: number
  containerHeight: number
  renderItem: (item: T, index: number) => React.ReactNode
  overscan?: number
  className?: string
}

export function VirtualScroll<T>({
  items,
  itemHeight,
  containerHeight,
  renderItem,
  overscan = 5,
  className = ''
}: VirtualScrollProps<T>) {
  const [scrollTop, setScrollTop] = useState(0)
  const scrollElementRef = useRef<HTMLDivElement>(null)

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop)
  }

  const { virtualItems, totalHeight } = useMemo(() => {
    const itemCount = items.length
    const totalHeight = itemCount * itemHeight

    const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan)
    const endIndex = Math.min(
      itemCount - 1,
      Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
    )

    const virtualItems = []
    for (let i = startIndex; i <= endIndex; i++) {
      virtualItems.push({
        index: i,
        item: items[i],
        offsetTop: i * itemHeight
      })
    }

    return { virtualItems, totalHeight }
  }, [items, itemHeight, scrollTop, containerHeight, overscan])

  return (
    <div
      ref={scrollElementRef}
      className={`overflow-auto ${className}`}
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        {virtualItems.map(({ index, item, offsetTop }) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: offsetTop,
              left: 0,
              right: 0,
              height: itemHeight
            }}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  )
}

// Hook for virtual grid
export function useVirtualGrid<T>({
  items,
  itemWidth,
  itemHeight,
  containerWidth,
  containerHeight,
  gap = 0
}: {
  items: T[]
  itemWidth: number
  itemHeight: number
  containerWidth: number
  containerHeight: number
  gap?: number
}) {
  const [scrollTop, setScrollTop] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const columnsPerRow = Math.floor((containerWidth + gap) / (itemWidth + gap))
  const rowCount = Math.ceil(items.length / columnsPerRow)

  const startRowIndex = Math.max(0, Math.floor(scrollTop / (itemHeight + gap)) - 1)
  const endRowIndex = Math.min(
    rowCount - 1,
    Math.ceil((scrollTop + containerHeight) / (itemHeight + gap)) + 1
  )

  const visibleItems = []
  for (let rowIndex = startRowIndex; rowIndex <= endRowIndex; rowIndex++) {
    for (let colIndex = 0; colIndex < columnsPerRow; colIndex++) {
      const itemIndex = rowIndex * columnsPerRow + colIndex
      if (itemIndex < items.length) {
        visibleItems.push({
          item: items[itemIndex],
          index: itemIndex,
          x: colIndex * (itemWidth + gap),
          y: rowIndex * (itemHeight + gap)
        })
      }
    }
  }

  return {
    visibleItems,
    totalHeight: rowCount * (itemHeight + gap) - gap,
    totalWidth: columnsPerRow * (itemWidth + gap) - gap,
    setScrollTop,
    setScrollLeft
  }
}
