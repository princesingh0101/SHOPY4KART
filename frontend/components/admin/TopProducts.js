'use client'

import { motion } from 'framer-motion'
import { Package, TrendingUp, Star } from 'lucide-react'

const TopProducts = () => {
  const topProducts = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      sales: 234,
      revenue: 31485600,
      growth: 23.5,
      image: '/api/placeholder/60/60'
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24',
      sales: 189,
      revenue: 24569811,
      growth: 18.2,
      image: '/api/placeholder/60/60'
    },
    {
      id: 3,
      name: 'MacBook Air M3',
      sales: 156,
      revenue: 17924400,
      growth: 15.8,
      image: '/api/placeholder/60/60'
    },
    {
      id: 4,
      name: 'Nike Air Max 270',
      sales: 89,
      revenue: 1156555,
      growth: 12.1,
      image: '/api/placeholder/60/60'
    },
    {
      id: 5,
      name: 'AirPods Pro 2',
      sales: 67,
      revenue: 1675650,
      growth: 8.9,
      image: '/api/placeholder/60/60'
    }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Top Products
        </h3>
        <motion.button
          whileHover={{ scale: 1.02 }}
          className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
        >
          View All
        </motion.button>
      </div>

      <div className="space-y-4">
        {topProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            {/* Rank */}
            <div className="w-8 h-8 flex items-center justify-center">
              <span className="text-sm font-bold text-gray-500 dark:text-gray-400">
                #{index + 1}
              </span>
            </div>

            {/* Product Image */}
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
              <Package size={20} className="text-gray-400" />
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-900 dark:text-white text-sm truncate">
                {product.name}
              </h4>
              <div className="flex items-center space-x-3 mt-1">
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {product.sales} sales
                </span>
                <span className="text-xs font-medium text-green-600 dark:text-green-400">
                  ₹{(product.revenue / 100000).toFixed(1)}L
                </span>
              </div>
            </div>

            {/* Growth */}
            <div className="flex items-center space-x-1 text-green-600 dark:text-green-400">
              <TrendingUp size={14} />
              <span className="text-sm font-medium">+{product.growth}%</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-gray-900 dark:text-white">
              ₹{(topProducts.reduce((sum, p) => sum + p.revenue, 0) / 100000).toFixed(1)}L
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Total Revenue</div>
          </div>
          <div>
            <div className="text-lg font-bold text-primary-600 dark:text-primary-400">
              {topProducts.reduce((sum, p) => sum + p.sales, 0)}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Total Sales</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopProducts