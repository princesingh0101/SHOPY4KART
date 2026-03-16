'use client'

import { motion } from 'framer-motion'

const FixedColorCard = ({ children, className = '', variant = 'default', ...props }) => {
  const variants = {
    default: 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-200 dark:border-gray-700',
    primary: 'bg-primary-50 dark:bg-primary-900/20 text-gray-900 dark:text-gray-100 border-primary-200 dark:border-primary-800',
    secondary: 'bg-secondary-50 dark:bg-secondary-900/20 text-gray-900 dark:text-gray-100 border-secondary-200 dark:border-secondary-800',
    success: 'bg-green-50 dark:bg-green-900/20 text-green-900 dark:text-green-100 border-green-200 dark:border-green-800',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-900 dark:text-yellow-100 border-yellow-200 dark:border-yellow-800',
    error: 'bg-red-50 dark:bg-red-900/20 text-red-900 dark:text-red-100 border-red-200 dark:border-red-800',
    glass: 'bg-white/80 dark:bg-gray-800/80 backdrop-blur-md text-gray-900 dark:text-gray-100 border-white/20 dark:border-gray-700/50'
  }

  return (
    <motion.div
      className={`
        ${variants[variant]}
        border rounded-xl shadow-sm transition-all duration-200
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default FixedColorCard