'use client'

import { motion } from 'framer-motion'
import { 
  ShoppingBag, UserPlus, Package, TrendingUp, 
  Bell, Clock, User, Check, AlertCircle
} from 'lucide-react'

const RecentActivities = () => {
  const activities = [
    {
      id: 1,
      type: 'order',
      title: 'New Order Received',
      description: 'Order #12345 from John Doe - iPhone 15 Pro Max',
      amount: '₹1,34,900',
      time: '2 minutes ago',
      icon: ShoppingBag,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      id: 2,
      type: 'employee',
      title: 'New Employee Added',
      description: 'Sarah Smith joined as Marketing Manager',
      time: '1 hour ago',
      icon: UserPlus,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      id: 3,
      type: 'product',
      title: 'Product Updated',
      description: 'Samsung Galaxy S24 Ultra stock updated',
      time: '2 hours ago',
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30'
    },
    {
      id: 4,
      type: 'alert',
      title: 'Low Stock Alert',
      description: 'MacBook Air M3 - Only 5 units remaining',
      time: '3 hours ago',
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30'
    },
    {
      id: 5,
      type: 'sale',
      title: 'Daily Target Achieved',
      description: 'Sales target of ₹10L achieved for today',
      time: '4 hours ago',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30'
    }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Activities
        </h3>
        <motion.button
          whileHover={{ scale: 1.02 }}
          className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
        >
          View All
        </motion.button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className={`p-2 rounded-lg ${activity.bgColor} flex-shrink-0`}>
                <Icon size={16} className={activity.color} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                  {activity.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  {activity.description}
                </p>
                {activity.amount && (
                  <p className="font-semibold text-green-600 dark:text-green-400 text-sm mt-1">
                    {activity.amount}
                  </p>
                )}
                <div className="flex items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
                  <Clock size={12} className="mr-1" />
                  {activity.time}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default RecentActivities