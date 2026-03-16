'use client'

import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Star, Eye, Truck, Shield } from 'lucide-react'
import PriceDisplay from './PriceDisplay'
import { useCart } from '@/contexts/CartContext'
import toast from 'react-hot-toast'

const ProductCard = ({ product, featured = false }) => {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addToCart({
      id: product._id || product.id,
      name: product.title,
      price: product.price,
      image: product.image_url
    })
    toast.success(`Added ${product.title} to cart!`)
  }

  const handleViewProduct = () => {
    // Navigate to product detail page
    window.location.href = `/products/${product._id || product.id}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className={`
        group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl 
        transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 dark:border-gray-700
        ${featured ? 'ring-2 ring-primary-500 ring-opacity-20' : ''}
      `}
      onClick={handleViewProduct}
    >
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
            ⭐ Featured
          </span>
        </div>
      )}

      {/* Wishlist Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={(e) => e.stopPropagation()}
        className="absolute top-3 right-3 z-10 p-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-colors"
      >
        <Heart size={16} className="text-gray-600 dark:text-gray-400 hover:text-red-500" />
      </motion.button>

      {/* Product Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingCart size={48} className="text-gray-400" />
          </div>
        )}

        {/* Quick Action Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation()
              handleViewProduct()
            }}
            className="bg-white/90 dark:bg-gray-800/90 text-gray-800 dark:text-white p-3 rounded-full shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-colors"
          >
            <Eye size={20} />
          </motion.button>
        </div>

        {/* Delivery Badge */}
        <div className="absolute bottom-3 left-3">
          <div className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
            <Truck size={12} />
            <span>10-min delivery</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 space-y-3">
        {/* Category & Rating */}
        <div className="flex items-center justify-between text-xs">
          <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star size={12} className="text-yellow-500 fill-current" />
            <span className="text-gray-600 dark:text-gray-300">
              {product.rating?.toFixed(1) || '4.5'} ({product.reviews_count || 0})
            </span>
          </div>
        </div>

        {/* Product Title */}
        <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {product.title}
        </h3>

        {/* Price */}
        <PriceDisplay
          price={product.price}
          originalPrice={product.original_price}
          discount={product.discount_percentage}
          size="md"
        />

        {/* Features */}
        {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {product.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="text-xs bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Trust Indicators */}
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <Shield size={12} className="text-green-600 dark:text-green-400" />
            <span>Verified Seller</span>
          </div>
          <div className="flex items-center gap-1">
            <Truck size={12} className="text-blue-600 dark:text-blue-400" />
            <span>Free Delivery</span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white py-3 rounded-xl font-medium shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  )
}

export default ProductCard