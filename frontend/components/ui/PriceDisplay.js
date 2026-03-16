'use client'

import { motion } from 'framer-motion'

const PriceDisplay = ({ price, originalPrice, discount, size = 'md', showCurrency = true }) => {
  const formatPrice = (amount) => {
    if (!amount) return '₹0'
    
    // Convert to Indian number format
    const formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
    
    return showCurrency ? formatted : formatted.replace('₹', '')
  }

  const sizeClasses = {
    sm: {
      current: 'text-sm font-bold',
      original: 'text-xs',
      discount: 'text-xs'
    },
    md: {
      current: 'text-lg font-bold',
      original: 'text-sm',
      discount: 'text-sm'
    },
    lg: {
      current: 'text-xl font-bold',
      original: 'text-base',
      discount: 'text-base'
    },
    xl: {
      current: 'text-2xl font-bold',
      original: 'text-lg',
      discount: 'text-lg'
    }
  }

  const classes = sizeClasses[size] || sizeClasses.md

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* Current Price */}
      <motion.span
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className={`${classes.current} text-green-600 dark:text-green-400`}
      >
        {formatPrice(price)}
      </motion.span>

      {/* Original Price (if different) */}
      {originalPrice && originalPrice > price && (
        <span
          className={`${classes.original} text-gray-500 dark:text-gray-400 line-through`}
        >
          {formatPrice(originalPrice)}
        </span>
      )}

      {/* Discount Badge */}
      {discount && discount > 0 && (
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`${classes.discount} bg-red-500 text-white px-2 py-1 rounded-full font-medium shadow-sm`}
        >
          {discount}% OFF
        </motion.span>
      )}

      {/* Special Indian pricing indicators */}
      {price < 1000 && (
        <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full font-medium">
          Under ₹1,000
        </span>
      )}

      {price >= 50000 && (
        <span className="text-xs bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-2 py-1 rounded-full font-medium">
          Premium
        </span>
      )}
    </div>
  )
}

export default PriceDisplay