'use client'

import { memo, useMemo, useCallback } from 'react'
import { motion } from 'framer-motion'

// Memoized Product Card for better performance
export const OptimizedProductCard = memo(({ product, featured, onAddToCart }) => {
  const handleClick = useCallback(() => {
    onAddToCart?.(product)
  }, [product, onAddToCart])

  const cardVariants = useMemo(() => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    whileHover: { y: -5, scale: 1.02 }
  }), [])

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="whileHover"
      transition={{ duration: 0.3 }}
      className={`
        group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl 
        transition-all duration-300 overflow-hidden cursor-pointer border border-gray-200 dark:border-gray-700
        ${featured ? 'ring-2 ring-primary-500/20 dark:ring-primary-400/30' : ''}
      `}
      onClick={handleClick}
    >
      {/* Rest of product card content */}
    </motion.div>
  )
})

OptimizedProductCard.displayName = 'OptimizedProductCard'

// Performance monitoring hook
export const usePerformanceMonitor = () => {
  const logPerformance = useCallback((label, fn) => {
    const start = performance.now()
    const result = fn()
    const end = performance.now()
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`⚡ ${label}: ${(end - start).toFixed(2)}ms`)
    }
    
    return result
  }, [])

  return { logPerformance }
}

// Lazy loading wrapper
export const LazySection = memo(({ children, threshold = 0.1 }) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  return (
    <div ref={ref}>
      {isVisible ? children : <div className="h-64 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-xl" />}
    </div>
  )
})

LazySection.displayName = 'LazySection'