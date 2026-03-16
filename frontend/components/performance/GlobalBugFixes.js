'use client'

import { useEffect, useCallback, useMemo } from 'react'

// Global performance and bug fixes
export const useGlobalBugFixes = () => {
  
  // Fix 1: Memory leak prevention
  useEffect(() => {
    const cleanup = () => {
      // Clear all timers
      if (window.shopy4kartTimers) {
        window.shopy4kartTimers.forEach(timer => clearTimeout(timer))
        window.shopy4kartTimers = []
      }
      
      // Clear all intervals
      if (window.shopy4kartIntervals) {
        window.shopy4kartIntervals.forEach(interval => clearInterval(interval))
        window.shopy4kartIntervals = []
      }
      
      // Clear any dangling event listeners
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
    }

    const handleResize = () => {
      // Debounced resize handler
      clearTimeout(window.resizeTimer)
      window.resizeTimer = setTimeout(() => {
        const vh = window.innerHeight * 0.01
        document.documentElement.style.setProperty('--vh', `${vh}px`)
      }, 100)
    }

    const handleScroll = () => {
      // Throttled scroll handler
      if (!window.scrolling) {
        window.scrolling = true
        requestAnimationFrame(() => {
          // Handle scroll events
          window.scrolling = false
        })
      }
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('beforeunload', cleanup)

    // Initial setup
    handleResize()

    return cleanup
  }, [])

  // Fix 2: Color system stabilization
  useEffect(() => {
    const ensureColorSystem = () => {
      const root = document.documentElement
      const theme = localStorage.getItem('theme') || 'light'
      
      // Force proper theme application
      root.setAttribute('data-theme', theme)
      if (theme === 'dark') {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }

      // Ensure CSS variables are properly set
      if (theme === 'dark') {
        root.style.setProperty('--tw-prose-body', 'rgb(209 213 219)')
        root.style.setProperty('--tw-prose-headings', 'rgb(243 244 246)')
      } else {
        root.style.setProperty('--tw-prose-body', 'rgb(55 65 81)')
        root.style.setProperty('--tw-prose-headings', 'rgb(17 24 39)')
      }
    }

    ensureColorSystem()
    
    // Watch for theme changes
    const observer = new MutationObserver(ensureColorSystem)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme']
    })

    return () => observer.disconnect()
  }, [])

  // Fix 3: Focus management
  useEffect(() => {
    const handleFocus = (e) => {
      if (e.target.matches('button, a, input, textarea, select')) {
        e.target.style.outline = '2px solid rgb(59 130 246)'
        e.target.style.outlineOffset = '2px'
      }
    }

    const handleBlur = (e) => {
      e.target.style.outline = ''
      e.target.style.outlineOffset = ''
    }

    document.addEventListener('focusin', handleFocus)
    document.addEventListener('focusout', handleBlur)

    return () => {
      document.removeEventListener('focusin', handleFocus)
      document.removeEventListener('focusout', handleBlur)
    }
  }, [])

  return {
    isFixed: true
  }
}

// Performance optimization utilities
export const usePerformanceOptimizations = () => {
  
  // Optimized debounce
  const debounce = useCallback((func, delay) => {
    let timeoutId
    return (...args) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => func.apply(null, args), delay)
    }
  }, [])

  // Optimized throttle
  const throttle = useCallback((func, limit) => {
    let inThrottle
    return (...args) => {
      if (!inThrottle) {
        func.apply(null, args)
        inThrottle = true
        setTimeout(() => inThrottle = false, limit)
      }
    }
  }, [])

  // Memoized calculations
  const calculations = useMemo(() => ({
    formatPrice: (price) => {
      if (typeof price !== 'number' || isNaN(price)) return '₹0'
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(price)
    },
    
    formatDate: (date) => {
      if (!date) return ''
      return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short', 
        day: 'numeric'
      })
    },
    
    calculateDiscount: (original, current) => {
      if (!original || !current || original <= current) return 0
      return Math.round(((original - current) / original) * 100)
    },
    
    truncateText: (text, length = 100) => {
      if (!text) return ''
      return text.length > length ? text.substring(0, length) + '...' : text
    }
  }), [])

  return {
    debounce,
    throttle,
    ...calculations
  }
}

// Image optimization hook
export const useImageOptimization = () => {
  const [loadedImages, setLoadedImages] = useState(new Set())
  
  const optimizeImage = useCallback((src) => {
    if (loadedImages.has(src)) return src
    
    // Create optimized image URL
    const optimizedSrc = src.includes('placeholder') ? src : 
      `${src}?w=800&h=600&f=webp&q=85`
    
    return optimizedSrc
  }, [loadedImages])

  const markAsLoaded = useCallback((src) => {
    setLoadedImages(prev => new Set([...prev, src]))
  }, [])

  return { optimizeImage, markAsLoaded }
}

// Error boundary hook
export const useErrorHandling = () => {
  const [errors, setErrors] = useState([])

  const handleError = useCallback((error, errorInfo = {}) => {
    console.error('Shopy4Kart Error:', error)
    
    setErrors(prev => [...prev, {
      id: Date.now(),
      message: error.message || 'An error occurred',
      stack: error.stack,
      timestamp: new Date().toISOString(),
      ...errorInfo
    }])

    // Send to error reporting service in production
    if (process.env.NODE_ENV === 'production') {
      // Analytics.track('error', { error: error.message })
    }
  }, [])

  const clearErrors = useCallback(() => {
    setErrors([])
  }, [])

  return {
    errors,
    handleError,
    clearErrors,
    hasErrors: errors.length > 0
  }
}

// Local storage optimization
export const useOptimizedStorage = () => {
  const getItem = useCallback((key) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.warn(`Error reading from localStorage key "${key}":`, error)
      return null
    }
  }, [])

  const setItem = useCallback((key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.warn(`Error writing to localStorage key "${key}":`, error)
      return false
    }
  }, [])

  const removeItem = useCallback((key) => {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.warn(`Error removing from localStorage key "${key}":`, error)
      return false
    }
  }, [])

  return { getItem, setItem, removeItem }
}