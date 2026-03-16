'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, Filter, SlidersHorizontal, Grid, List, Star, 
  Heart, Share2, Compare, Truck, Shield, Award, Zap,
  ChevronDown, ChevronRight, X, Check, ArrowUpDown
} from 'lucide-react'

const FlipkartLikeFeatures = () => {
  const [viewMode, setViewMode] = useState('grid') // grid or list
  const [sortBy, setSortBy] = useState('popularity')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    priceRange: [0, 200000],
    brands: [],
    ratings: 4,
    discount: 0,
    delivery: 'all'
  })

  const sortOptions = [
    { id: 'popularity', label: 'Popularity', icon: Star },
    { id: 'price_low', label: 'Price: Low to High', icon: ArrowUpDown },
    { id: 'price_high', label: 'Price: High to Low', icon: ArrowUpDown },
    { id: 'rating', label: 'Customer Rating', icon: Star },
    { id: 'newest', label: 'Newest First', icon: Zap },
    { id: 'discount', label: 'Discount: High to Low', icon: Award }
  ]

  const filterCategories = [
    {
      title: 'Price Range',
      content: (
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <input
              type="number"
              placeholder="Min"
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
            />
            <span className="text-gray-500">to</span>
            <input
              type="number"
              placeholder="Max"
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
            />
          </div>
          <input
            type="range"
            min="0"
            max="200000"
            className="w-full"
          />
        </div>
      )
    },
    {
      title: 'Brands',
      content: (
        <div className="space-y-2">
          {['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony'].map(brand => (
            <label key={brand} className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="rounded" />
              <span className="text-sm text-gray-700 dark:text-gray-300">{brand}</span>
            </label>
          ))}
        </div>
      )
    },
    {
      title: 'Customer Rating',
      content: (
        <div className="space-y-2">
          {[4, 3, 2, 1].map(rating => (
            <label key={rating} className="flex items-center space-x-2 cursor-pointer">
              <input type="radio" name="rating" />
              <div className="flex items-center space-x-1">
                <span className="text-sm">{rating}</span>
                <Star size={14} className="text-yellow-500 fill-current" />
                <span className="text-sm text-gray-500">& above</span>
              </div>
            </label>
          ))}
        </div>
      )
    },
    {
      title: 'Discount',
      content: (
        <div className="space-y-2">
          {['50% or more', '40% or more', '30% or more', '20% or more', '10% or more'].map(discount => (
            <label key={discount} className="flex items-center space-x-2 cursor-pointer">
              <input type="radio" name="discount" />
              <span className="text-sm text-gray-700 dark:text-gray-300">{discount}</span>
            </label>
          ))}
        </div>
      )
    }
  ]

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">
      {/* Search and Filter Bar */}
      <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Search Bar */}
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for products, brands and more..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium"
            >
              Search
            </motion.button>
          </div>

          {/* Filter and Sort Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Filters Toggle */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={() => setShowFilters(!showFilters)}
                className={`
                  flex items-center space-x-2 px-4 py-2 border rounded-lg transition-colors
                  ${showFilters 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                  }
                `}
              >
                <Filter size={16} />
                <span className="font-medium">Filters</span>
              </motion.button>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-primary-500"
                >
                  {sortOptions.map(option => (
                    <option key={option.id} value={option.id}>
                      Sort by: {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setViewMode('grid')}
                className={`
                  p-2 rounded-lg transition-colors
                  ${viewMode === 'grid' 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }
                `}
              >
                <Grid size={16} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setViewMode('list')}
                className={`
                  p-2 rounded-lg transition-colors
                  ${viewMode === 'list' 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }
                `}
              >
                <List size={16} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="w-80 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 h-fit"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Filters
                    </h3>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowFilters(false)}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                    >
                      <X size={16} className="text-gray-500" />
                    </motion.button>
                  </div>

                  <div className="space-y-6">
                    {filterCategories.map((category, index) => (
                      <div key={index} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                        <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                          {category.title}
                        </h4>
                        {category.content}
                      </div>
                    ))}
                  </div>

                  {/* Clear Filters */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-6 px-4 py-2 border border-primary-600 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                  >
                    Clear All Filters
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid/List */}
          <div className="flex-1">
            {/* Results Info */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600 dark:text-gray-400">
                Showing 1-20 of 1000+ results for "smartphones"
              </p>
              
              {/* Quick Filters */}
              <div className="flex items-center space-x-2">
                {['Fast Delivery', 'Great Offers', 'Top Rated'].map(filter => (
                  <span
                    key={filter}
                    className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-xs font-medium"
                  >
                    {filter}
                  </span>
                ))}
              </div>
            </div>

            {/* Products Display */}
            <div className={`
              ${viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
                : 'space-y-4'
              }
            `}>
              {/* Sample product cards would go here */}
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🛍️</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Enhanced Shopping Experience
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Advanced filtering and sorting just like Flipkart, but better!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlipkartLikeFeatures