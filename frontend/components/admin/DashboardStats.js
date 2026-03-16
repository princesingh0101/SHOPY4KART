'use client'

import { motion } from 'framer-motion'
import { 
  DollarSign, ShoppingBag, Users, Package, 
  TrendingUp, TrendingDown, Eye, ArrowUpRight
} from 'lucide-react'

const DashboardStats = ({ data }) => {
  const stats = [
    {
      id: 'revenue',
      title: 'Total Revenue',
      value: `₹${(data.stats.totalRevenue / 100000).toFixed(1)}L`,
      change: data.revenueGrowth,
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      id: 'orders',
      title: 'Total Orders',
      value: data.stats.totalOrders.toLocaleString(),
      change: data.ordersGrowth,
      icon: ShoppingBag,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      id: 'customers',
      title: 'Total Customers',
      value: data.stats.totalCustomers.toLocaleString(),
      change: data.customersGrowth,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    },
    {
      id: 'products',
      title: 'Total Products',
      value: data.stats.totalProducts.toLocaleString(),
      change: data.productsGrowth,
      icon: Package,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    }
  ]

  const additionalStats = [
    {
      title: 'Active Employees',
      value: data.stats.activeEmployees,
      icon: Users,
      color: 'text-indigo-600'
    },
    {
      title: 'Pending Orders',
      value: data.stats.pendingOrders,
      icon: Eye,
      color: 'text-yellow-600'
    }
  ]

  return (
    <div className="space-y-6 mb-8">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`
              bg-white dark:bg-gray-800 rounded-xl p-6 border-2 ${stat.borderColor}
              ${stat.bgColor} hover:shadow-lg transition-shadow cursor-pointer
            `}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bgColor.replace('dark:bg-', 'dark:bg-').replace('/20', '/30')}`}>
                <stat.icon size={24} className={stat.color} />
              </div>
              <div className="flex items-center space-x-1">
                {stat.change > 0 ? (
                  <TrendingUp size={16} className="text-green-500" />
                ) : (
                  <TrendingDown size={16} className="text-red-500" />
                )}
                <span className={`text-sm font-medium ${
                  stat.change > 0 ? 'text-green-500' : 'text-red-500'
                }`}>
                  {stat.change > 0 ? '+' : ''}{stat.change}%
                </span>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {stat.title}
              </p>
            </div>

            <div className="mt-4 flex items-center text-xs text-gray-500 dark:text-gray-400">
              <ArrowUpRight size={12} className="mr-1" />
              <span>View Details</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {additionalStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (index + 4) * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center space-x-3">
              <stat.icon size={20} className={stat.color} />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Quick Actions */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl p-4 hover:from-primary-700 hover:to-secondary-700 transition-colors"
        >
          <div className="text-center">
            <Package size={20} className="mx-auto mb-2" />
            <p className="text-sm font-medium">Add Product</p>
          </div>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-4 hover:from-green-700 hover:to-emerald-700 transition-colors"
        >
          <div className="text-center">
            <Users size={20} className="mx-auto mb-2" />
            <p className="text-sm font-medium">Add Employee</p>
          </div>
        </motion.button>
      </div>
    </div>
  )
}

export default DashboardStats