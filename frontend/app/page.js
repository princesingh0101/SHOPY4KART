'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import HeroSection from '@/components/home/HeroSection'
import CategoryGrid from '@/components/home/CategoryGrid'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import DeliveryFeatures from '@/components/home/DeliveryFeatures'
import NewsletterSignup from '@/components/home/NewsletterSignup'
import ProductCarousel from '@/components/home/ProductCarousel'
import AntiFlipkartFeatures from '@/components/home/AntiFlipkartFeatures'
import OffersBanner from '@/components/enhanced/OffersBanner'
import TrendingSection from '@/components/enhanced/TrendingSection'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <HeroSection />
      
      {/* Delivery Features */}
      <DeliveryFeatures />
      
      {/* Special Offers Banner */}
      <OffersBanner />
      
      {/* Anti-Flipkart Features */}
      <AntiFlipkartFeatures />
      
      {/* Trending Products Section */}
      <TrendingSection />
      
      {/* Category Grid */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              🛍️ Shop by Category
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Discover amazing products across all categories with best prices in India
            </p>
          </motion.div>
          <CategoryGrid />
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              ⭐ Featured Products
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Handpicked premium items with guaranteed quality and best prices
            </p>
          </motion.div>
          <FeaturedProducts />
        </div>
      </section>
      
      {/* Product Carousel */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              🔥 Hot Deals
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Limited time offers with maximum savings - Grab them before they're gone!
            </p>
          </motion.div>
          <ProductCarousel />
        </div>
      </section>
      
      {/* Newsletter Signup */}
      <NewsletterSignup />
    </motion.div>
  )
}