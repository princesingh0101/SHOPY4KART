'use client'

import { motion } from 'framer-motion'
import { Gift, Clock, Zap, Shield, Truck, Star } from 'lucide-react'

const OffersBanner = () => {
  const offers = [
    {
      icon: Gift,
      title: "Free Gifts",
      description: "On orders above ₹2,999",
      color: "from-pink-500 to-rose-500",
      bgColor: "bg-pink-50 dark:bg-pink-900/20"
    },
    {
      icon: Clock,
      title: "10-Min Delivery",
      description: "Fastest in India",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
      icon: Zap,
      title: "Flash Sales",
      description: "Up to 70% off",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20"
    },
    {
      icon: Shield,
      title: "Money Back",
      description: "100% guarantee",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50 dark:bg-green-900/20"
    },
    {
      icon: Truck,
      title: "Free Shipping",
      description: "On all orders",
      color: "from-purple-500 to-violet-500",
      bgColor: "bg-purple-50 dark:bg-purple-900/20"
    },
    {
      icon: Star,
      title: "Premium Quality",
      description: "Verified products",
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-indigo-50 dark:bg-indigo-900/20"
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            🎉 Special Offers Just for You!
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Exclusive deals and benefits that make shopping even better
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                y: -5
              }}
              className={`
                ${offer.bgColor} rounded-2xl p-6 text-center cursor-pointer
                border border-gray-100 dark:border-gray-700
                hover:shadow-lg transition-all duration-300
                group
              `}
            >
              <motion.div
                whileHover={{ rotate: 10 }}
                className={`
                  inline-flex items-center justify-center w-12 h-12 rounded-xl
                  bg-gradient-to-r ${offer.color} text-white shadow-lg mb-3
                  group-hover:shadow-xl transition-shadow
                `}
              >
                <offer.icon size={24} />
              </motion.div>
              
              <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-sm md:text-base">
                {offer.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                {offer.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary-600 via-secondary-500 to-primary-600 rounded-3xl p-8 text-center text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Experience India's Fastest Shopping? 🚀
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Join millions of happy customers who choose us for speed, quality, and great prices!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-600 px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Start Shopping Now
            </motion.button>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-4 right-4 opacity-20">
            <Gift size={48} />
          </div>
          <div className="absolute bottom-4 left-4 opacity-20">
            <Zap size={48} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default OffersBanner