'use client'

import { useEffect, useCallback, useMemo } from 'react'

// Performance monitoring and bug fixes
export const useBugFixes = () => {
  // Fix memory leaks
  useEffect(() => {
    const handleMemoryCleanup = () => {
      // Clear any dangling timers
      if (window.shopy4kartTimers) {
        window.shopy4kartTimers.forEach(timer => clearTimeout(timer))
        window.shopy4kartTimers = []
      }
      
      // Clear any dangling intervals
      if (window.shopy4kartIntervals) {
        window.shopy4kartIntervals.forEach(interval => clearInterval(interval))
        window.shopy4kartIntervals = []
      }
    }

    window.addEventListener('beforeunload', handleMemoryCleanup)
    return () => {
      window.removeEventListener('beforeunload', handleMemoryCleanup)
      handleMemoryCleanup()
    }
  }, [])

  // Fix scroll restoration
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  // Fix iOS Safari viewport issues
  useEffect(() => {
    const handleViewportFix = () => {
      const vh = window.innerHeight * 0.01
      document.documentElement.style.setProperty('--vh', `${vh}px`)
    }

    handleViewportFix()
    window.addEventListener('resize', handleViewportFix)
    window.addEventListener('orientationchange', handleViewportFix)

    return () => {
      window.removeEventListener('resize', handleViewportFix)
      window.removeEventListener('orientationchange', handleViewportFix)
    }
  }, [])

  return {
    isFixed: true
  }
}

// Performance optimization hooks
export const usePerformanceOptimizer = () => {
  const throttle = useCallback((func, limit) => {
    let inThrottle
    return function() {
      const args = arguments
      const context = this
      if (!inThrottle) {
        func.apply(context, args)
        inThrottle = true
        setTimeout(() => inThrottle = false, limit)
      }
    }
  }, [])

  const debounce = useCallback((func, delay) => {
    let timeoutId
    return function(...args) {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => func.apply(this, args), delay)
    }
  }, [])

  const memoizedCalculation = useMemo(() => {
    return {
      formatPrice: (price) => {
        return new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        }).format(price)
      },
      
      calculateDiscount: (original, current) => {
        if (!original || !current) return 0
        return Math.round(((original - current) / original) * 100)
      },
      
      formatDate: (date) => {
        return new Date(date).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })
      }
    }
  }, [])

  return {
    throttle,
    debounce,
    formatPrice: memoizedCalculation.formatPrice,
    calculateDiscount: memoizedCalculation.calculateDiscount,
    formatDate: memoizedCalculation.formatDate
  }
}

// Color system fixes
export const useColorSystemFix = () => {
  useEffect(() => {
    // Ensure proper color variables are set
    const root = document.documentElement
    const theme = localStorage.getItem('theme') || 'light'
    
    // Force proper theme application
    if (theme === 'dark') {
      root.classList.add('dark')
      root.setAttribute('data-theme', 'dark')
    } else {
      root.classList.remove('dark')
      root.setAttribute('data-theme', 'light')
    }

    // Fix color contrast issues
    const fixColorContrast = () => {
      const elements = document.querySelectorAll('[class*="text-gray"]')
      elements.forEach(el => {
        if (theme === 'dark') {
          el.style.color = 'rgb(209, 213, 219)' // gray-300
        }
      })
    }

    fixColorContrast()
  }, [])
}

// Image lazy loading fix
export const LazyImage = ({ src, alt, className, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  return (
    <div className={`relative overflow-hidden ${className}`} {...props}>
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      
      {hasError && (
        <div className="absolute inset-0 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <div className="text-gray-400 text-center">
            <div className="text-2xl mb-2">📷</div>
            <div className="text-sm">Image not available</div>
          </div>
        </div>
      )}
      
      <img
        src={src}
        alt={alt}
        className={`${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300 w-full h-full object-cover`}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
      />
    </div>
  )
}