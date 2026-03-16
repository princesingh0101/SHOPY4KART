'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Heart, ShoppingCart, Eye, Share2, X, Filter, Grid, List,
  Star, Tag, Percent, Clock, TrendingUp, AlertCircle
} from 'lucide-react'
import PriceDisplay from '@/components/ui/PriceDisplay'

const WishlistManager = () => {
  const [wishlistItems, setWishlistItems] = useState([])
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('recent')
  const [filterBy, setFilterBy] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  const sampleWishlist = [
    {
      id: '1',
      name: 'iPhone 15 Pro Max 256GB',
      currentPrice: 134900,
      originalPrice: 159900,
      discountPercent: 16,
      image: '/api/placeholder/300/300',
      rating: 4.8,
      reviews: 1245,
      category: 'Electronics',
      brand: 'Apple',
      addedDate: '2024-03-15',
      availability: 'in_stock',
      priceHistory: [159900, 149900, 139900, 134900],
      priceDropAlert: true,
      stockAlert: false
    },
    {
      id: '2', 
      name: 'Nike Air Max 270 React',
      currentPrice: 12995,
      originalPrice: 16995,
      discountPercent: 24,
      image: '/api/placeholder/300/300',
      rating: 4.6,
      reviews: 892,
      category: 'Fashion',
      brand: 'Nike',
      addedDate: '2024-03-10',
      availability: 'low_stock',
      priceHistory: [16995, 15995, 14995, 12995],
      priceDropAlert: true,
      stockAlert: true
    },
    {
      id: '3',
      name: 'Sony WH-1000XM5 Headphones',
      currentPrice: 29990,
      originalPrice: 34990,
      discountPercent: 14,
      image: '/api/placeholder/300/300',
      rating: 4.9,
      reviews: 567,
      category: 'Electronics',
      brand: 'Sony',
      addedDate: '2024-03-08',
      availability: 'out_of_stock',
      priceHistory: [34990, 32990, 31990, 29990],
      priceDropAlert: false,
      stockAlert: true
    }
  ]

  useEffect(() => {
    setWishlistItems(sampleWishlist)
  }, [])

  const removeFromWishlist = (itemId) => {
    setWishlistItems(items => items.filter(item => item.id !== itemId))
  }

  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case 'in_stock': return 'text-green-600 dark:text-green-400'
      case 'low_stock': return 'text-orange-600 dark:text-orange-400'
      case 'out_of_stock': return 'text-red-600 dark:text-red-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getAvailabilityText = (availability) => {
    switch (availability) {
      case 'in_stock': return 'In Stock'
      case 'low_stock': return 'Limited Stock'
      case 'out_of_stock': return 'Out of Stock'
      default: return 'Unknown'
    }
  }

  const filteredItems = wishlistItems.filter(item => {
    if (filterBy === 'all') return true
    if (filterBy === 'in_stock') return item.availability === 'in_stock'
    if (filterBy === 'on_sale') return item.discountPercent > 0
    if (filterBy === 'price_drop') return item.priceDropAlert
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Wishlist</h2>
          <p className="text-gray-600 dark:text-gray-400">{wishlistItems.length} items saved for later</p>
        </div>
        
        {/* View Controls */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 shadow' : ''}`}
            >
              <Grid size={16} className={viewMode === 'grid' ? 'text-primary-600' : 'text-gray-500'} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 shadow' : ''}`}
            >
              <List size={16} className={viewMode === 'list' ? 'text-primary-600' : 'text-gray-500'} />
            </motion.button>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <Filter size={16} />
            <span>Filter</span>
          </motion.button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Heart className="text-pink-600 dark:text-pink-400" size={24} />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{wishlistItems.length}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Items</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Tag className="text-green-600 dark:text-green-400" size={24} />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {wishlistItems.filter(item => item.availability === 'in_stock').length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Available</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Percent className="text-orange-600 dark:text-orange-400" size={24} />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {wishlistItems.filter(item => item.discountPercent > 0).length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">On Sale</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <TrendingUp className="text-blue-600 dark:text-blue-400" size={24} />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {wishlistItems.filter(item => item.priceDropAlert).length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Price Drops</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4"
          >
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Filter by</label>
                <select
                  value={filterBy}
                  onChange={(e) => setFilterBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="all">All Items</option>
                  <option value="in_stock">Available Only</option>
                  <option value="on_sale">On Sale</option>
                  <option value="price_drop">Price Dropped</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Sort by</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="recent">Recently Added</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="popularity">Most Popular</option>
                  <option value="discount">Highest Discount</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wishlist Items */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        <AnimatePresence>
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.1 }}
              className={`
                bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow group
                ${viewMode === 'list' ? 'flex items-center space-x-6' : ''}
              `}
            >
              {/* Product Image */}
              <div className={`relative ${viewMode === 'list' ? 'w-32 h-32 flex-shrink-0' : 'w-full h-48 mb-4'}`}>
                <div className="w-full h-full bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <ShoppingCart size={32} className="text-gray-400" />
                </div>
                
                {/* Alerts */}
                <div className="absolute top-2 left-2 space-y-1">
                  {item.priceDropAlert && (
                    <div className="bg-green-500 text-white px-2 py-1 rounded text-xs font-medium flex items-center space-x-1">
                      <TrendingUp size={10} />
                      <span>Price Drop</span>
                    </div>
                  )}
                  {item.stockAlert && (
                    <div className="bg-orange-500 text-white px-2 py-1 rounded text-xs font-medium flex items-center space-x-1">
                      <AlertCircle size={10} />
                      <span>Low Stock</span>
                    </div>
                  )}
                </div>

                {/* Remove Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-2 right-2 p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={16} className="text-gray-600 dark:text-gray-400" />
                </motion.button>
              </div>

              {/* Product Details */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 flex-1">
                    {item.name}
                  </h3>
                </div>

                <div className="flex items-center space-x-2 mb-3">
                  <Star size={14} className="text-yellow-500 fill-current" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {item.rating} ({item.reviews.toLocaleString()} reviews)
                  </span>
                </div>

                <div className="mb-3">
                  <PriceDisplay
                    price={item.currentPrice}
                    originalPrice={item.originalPrice}
                    discount={item.discountPercent}
                    size="md"
                  />
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className={`text-sm font-medium ${getAvailabilityColor(item.availability)}`}>
                    {getAvailabilityText(item.availability)}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Added {new Date(item.addedDate).toLocaleDateString('en-IN')}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={item.availability === 'out_of_stock'}
                    className={`
                      flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors
                      ${item.availability === 'out_of_stock'
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                        : 'bg-primary-600 hover:bg-primary-700 text-white'
                      }
                    `}
                  >
                    <ShoppingCart size={16} />
                    <span>{item.availability === 'out_of_stock' ? 'Out of Stock' : 'Add to Cart'}</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <Share2 size={16} className="text-gray-600 dark:text-gray-400" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <Eye size={16} className="text-gray-600 dark:text-gray-400" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <Heart size={48} className="text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No items in your wishlist</h3>
          <p className="text-gray-500 dark:text-gray-400">
            Start adding products you love to keep track of them!
          </p>
        </div>
      )}
    </div>
  )
}

export default WishlistManager