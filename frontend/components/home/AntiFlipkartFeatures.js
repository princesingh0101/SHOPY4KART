'use client'

import { motion } from 'framer-motion'
import { 
  Zap, 
  Shield, 
  Heart, 
  Clock, 
  Star, 
  CheckCircle, 
  XCircle,
  Smartphone,
  Search,
  ShoppingCart
} from 'lucide-react'

const comparisons = [
  {
    feature: "Page Load Speed",
    flipkart: "10+ seconds",
    shopy4kart: "2-3 seconds",
    icon: Zap,
    color: "text-green-500"
  },
  {
    feature: "Ads & Banners",
    flipkart: "Full of ads",
    shopy4kart: "Zero ads",
    icon: Shield,
    color: "text-blue-500"
  },
  {
    feature: "Mobile Experience",
    flipkart: "Laggy & slow",
    shopy4kart: "Smooth & fast",
    icon: Smartphone,
    color: "text-purple-500"
  }
]

const AntiFlipkartFeatures = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-full text-sm font-medium mb-4">
            <XCircle size={16} className="mr-2" />
            Flipkart Problems Solved
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Why Shopy4Kart is 
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent"> Better than Flipkart</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:gap-8">
          {comparisons.map((item, index) => (
            <motion.div
              key={item.feature}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="grid grid-cols-4 gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center font-medium text-gray-900 dark:text-white">
                <item.icon size={20} className={`mr-3 ${item.color}`} />
                {item.feature}
              </div>
              <div className="flex items-center text-red-600 text-sm">
                <XCircle size={16} className="mr-2" />
                {item.flipkart}
              </div>
              <div className="flex items-center text-green-600 text-sm">
                <CheckCircle size={16} className="mr-2" />
                {item.shopy4kart}
              </div>
              <div className="flex items-center justify-center">
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-xs font-medium">
                  ✅ Fixed
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AntiFlipkartFeatures