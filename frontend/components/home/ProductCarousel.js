'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'

const trendingProducts = [
  {
    id: 1,
    title: 'Wireless Headphones',
    price: 89.99,
    imageUrl: 'https://via.placeholder.com/300x160?text=Headphones',
    rating: 4.5,
    reviewsCount: 123
  },
  {
    id: 2,
    title: 'Smart Watch',
    price: 199.99,
    imageUrl: 'https://via.placeholder.com/300x160?text=Smart+Watch',
    rating: 4.7,
    reviewsCount: 89
  },
  {
    id: 3,
    title: 'Gaming Mouse',
    price: 45.99,
    imageUrl: 'https://via.placeholder.com/300x160?text=Gaming+Mouse',
    rating: 4.6,
    reviewsCount: 156
  },
  {
    id: 4,
    title: 'Bluetooth Speaker',
    price: 79.99,
    imageUrl: 'https://via.placeholder.com/300x160?text=Speaker',
    rating: 4.4,
    reviewsCount: 92
  },
  {
    id: 5,
    title: 'Laptop Stand',
    price: 34.99,
    imageUrl: 'https://via.placeholder.com/300x160?text=Laptop+Stand',
    rating: 4.8,
    reviewsCount: 67
  }
]

const ProductCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { addToCart } = useCart()

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, trendingProducts.length - 2))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, trendingProducts.length - 2)) % Math.max(1, trendingProducts.length - 2))
  }

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  return (
    <div className="relative">
      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex space-x-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={prevSlide}
            className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            <ChevronLeft size={20} className="text-gray-600 dark:text-gray-400" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={nextSlide}
            className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            <ChevronRight size={20} className="text-gray-600 dark:text-gray-400" />
          </motion.button>
        </div>
      </div>

      {/* Products Carousel */}
      <div className="overflow-hidden">
        <motion.div
          animate={{ x: -currentIndex * 288 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="flex space-x-6"
        >
          {trendingProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="flex-none w-72 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1">
                  {product.title}
                </h3>
                
                <div className="flex items-center space-x-1 mb-2">
                  <div className="flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={`${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">({product.reviewsCount})</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary-600">
                    ${product.price}
                  </span>
                  
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAddToCart(product)}
                    className="p-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                  >
                    <ShoppingCart size={16} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default ProductCarousel