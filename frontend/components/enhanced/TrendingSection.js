'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Flame, Crown, ArrowRight } from 'lucide-react'
import ProductCard from '@/components/ui/ProductCard'
import PriceDisplay from '@/components/ui/PriceDisplay'

const TrendingSection = () => {
  const [activeTab, setActiveTab] = useState('trending')

  const tabs = [
    { id: 'trending', label: 'Trending Now', icon: TrendingUp, color: 'text-blue-600' },
    { id: 'bestsellers', label: 'Bestsellers', icon: Crown, color: 'text-yellow-600' },
    { id: 'hot', label: 'Hot Deals', icon: Flame, color: 'text-red-600' }
  ]

  const trendingProducts = [
    {
      _id: '1',
      title: 'iPhone 15 Pro Max 256GB',
      price: 134900,
      original_price: 159900,
      image_url: 'https://via.placeholder.com/300x200?text=iPhone+15',
      rating: 4.8,
      reviews_count: 1245,
      discount_percentage: 16,
      category: 'Electronics',
      tags: ['trending', 'premium', 'smartphone'],
      trend_rank: 1
    },
    {
      _id: '2',
      title: 'Samsung Galaxy S24 Ultra',
      price: 129999,
      original_price: 149999,
      image_url: 'https://via.placeholder.com/300x200?text=Galaxy+S24',
      rating: 4.7,
      reviews_count: 892,
      discount_percentage: 13,
      category: 'Electronics',
      tags: ['trending', 'ai', 'camera'],
      trend_rank: 2
    },
    {
      _id: '3',
      title: 'MacBook Air M3 13-inch',
      price: 114900,
      original_price: 134900,
      image_url: 'https://via.placeholder.com/300x200?text=MacBook+Air',
      rating: 4.9,
      reviews_count: 567,
      discount_percentage: 15,
      category: 'Electronics',
      tags: ['trending', 'laptop', 'apple'],
      trend_rank: 3
    }
  ]

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            🔥 What's Trending in India
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Most popular products loved by millions of Indians
          </p>

          {/* Tabs */}
          <div className="flex justify-center">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-2 inline-flex">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300
                    ${activeTab === tab.id 
                      ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-md' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }
                  `}
                >
                  <tab.icon size={20} className={tab.color} />
                  {tab.label}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Trending Stats Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-2xl p-6 mb-12 border border-primary-100 dark:border-primary-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">2.5M+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Products sold this month</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">₹50L+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Savings delivered</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">4.8⭐</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Average customer rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">10 min</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Average delivery time</div>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trendingProducts.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Trending Rank Badge */}
              <div className="absolute -top-2 -left-2 z-10">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <TrendingUp size={12} />
                  #{product.trend_rank}
                </div>
              </div>
              
              <ProductCard product={product} featured={index === 0} />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white px-8 py-4 rounded-2xl font-medium shadow-lg transition-all duration-300 inline-flex items-center gap-2"
          >
            View All Trending Products
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default TrendingSection