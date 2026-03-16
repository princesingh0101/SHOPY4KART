'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Gift } from 'lucide-react'

const NewsletterSignup = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!email) {
      alert('Please enter your email address')
      return
    }

    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      alert('Successfully subscribed to newsletter!')
      setEmail('')
      setLoading(false)
    }, 1500)
  }

  return (
    <section className="relative py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-16 h-16 bg-white bg-opacity-20 rounded-full mb-6"
          >
            <Gift className="w-8 h-8 text-white" />
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Get Exclusive Deals & Updates
          </h2>
          
          <p className="text-xl text-white text-opacity-90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about flash sales, 
            new arrivals, and special offers. Plus, get 10% off your first order!
          </p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-12 pr-4 py-3 bg-white bg-opacity-20 backdrop-blur-lg border border-white border-opacity-30 rounded-xl text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              />
            </div>
            
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Subscribe'
              )}
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white text-opacity-90"
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white bg-opacity-60 rounded-full"></div>
              <span>10% off first order</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white bg-opacity-60 rounded-full"></div>
              <span>Exclusive flash sales</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white bg-opacity-60 rounded-full"></div>
              <span>Early access to deals</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default NewsletterSignup