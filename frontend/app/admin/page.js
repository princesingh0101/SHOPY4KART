'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { motion } from 'framer-motion'
import { Crown, ArrowRight, Shield, BarChart3, Users, Package } from 'lucide-react'

const AdminHomePage = () => {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()

  // Check if user has admin access
  const isAdminUser = user && user.email === 'princemadhavdata1@gmail.com'

  // Redirect if not admin
  useEffect(() => {
    if (!isAdminUser) {
      router.push('/')
      return
    }
  }, [user, router, isAdminUser])

  if (!isAdminUser) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Crown size={64} className="text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Access Denied
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            You need admin privileges to access this page.
          </p>
        </div>
      </div>
    )
  }

  useEffect(() => {
    // Auto redirect to dashboard after 2 seconds
    const timer = setTimeout(() => {
      router.push('/admin/dashboard')
    }, 2000)

    return () => clearTimeout(timer)
  }, [router])

  const navigateToDashboard = () => {
    router.push('/admin/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <Crown size={40} className="text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Shopy4Kart
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-primary-600 dark:text-primary-400 mb-2">
            Admin Dashboard
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Welcome to the most advanced e-commerce administration panel. 
            Manage products, employees, orders, and everything from one place.
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <Package className="w-8 h-8 text-blue-600 mb-3" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white">2,847</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Products</div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <Users className="w-8 h-8 text-green-600 mb-3" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white">47</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Employees</div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <BarChart3 className="w-8 h-8 text-purple-600 mb-3" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white">8,456</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Orders</div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <Shield className="w-8 h-8 text-orange-600 mb-3" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white">₹125L</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Revenue</div>
          </div>
        </motion.div>

        {/* Admin Access */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-200 dark:border-gray-700"
        >
          <div className="mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Crown size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Admin Access Granted
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Welcome {user?.username || 'Admin'}! You have full access to the Shopy4Kart administration panel.
            </p>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-6">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Current User:</div>
              <div className="font-semibold text-gray-900 dark:text-white">
                👨‍💼 Prince Kumar (Super Admin)
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                🏢 Frust Corporation India Pvt. Ltd.
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={navigateToDashboard}
              className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
            >
              <Crown size={24} />
              <span className="text-lg">Enter Admin Dashboard</span>
              <ArrowRight size={24} />
            </motion.button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push('/admin/products')}
                className="bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 text-blue-800 dark:text-blue-300 font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
              >
                <Package size={20} />
                <span>Products</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push('/admin/employees')}
                className="bg-green-100 dark:bg-green-900/30 hover:bg-green-200 dark:hover:bg-green-900/50 text-green-800 dark:text-green-300 font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
              >
                <Users size={20} />
                <span>Employees</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push('/')}
                className="bg-purple-100 dark:bg-purple-900/30 hover:bg-purple-200 dark:hover:bg-purple-900/50 text-purple-800 dark:text-purple-300 font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
              >
                <ArrowRight size={20} />
                <span>Main Site</span>
              </motion.button>
            </div>
          </div>

          {/* Auto Redirect Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 px-4 py-2 rounded-full text-sm">
              <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
              <span>Auto-redirecting to dashboard in 2 seconds...</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Access Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Quick Access Links:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/admin/dashboard" className="text-primary-600 dark:text-primary-400 hover:underline">
              📊 Dashboard
            </a>
            <a href="/admin/products" className="text-primary-600 dark:text-primary-400 hover:underline">
              📦 Products
            </a>
            <a href="/admin/employees" className="text-primary-600 dark:text-primary-400 hover:underline">
              👥 Employees
            </a>
            <a href="/" className="text-primary-600 dark:text-primary-400 hover:underline">
              🌐 Main Website
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminHomePage