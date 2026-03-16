'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Bell, Mail, MessageSquare, ShoppingBag, Percent, 
  Truck, Star, Gift, TrendingUp, Volume2, Vibrate,
  Smartphone, Monitor, Clock, Toggle
} from 'lucide-react'

const NotificationsManager = () => {
  const [notifications, setNotifications] = useState({
    orders: {
      email: true,
      push: true,
      sms: false,
      orderConfirmation: true,
      orderShipped: true,
      orderDelivered: true,
      orderCancelled: true,
      returnUpdates: true
    },
    offers: {
      email: true,
      push: true,
      sms: false,
      flashSales: true,
      personalizedOffers: true,
      newArrivals: false,
      priceDrops: true,
      stockAlerts: true
    },
    account: {
      email: true,
      push: false,
      sms: false,
      securityAlerts: true,
      profileUpdates: false,
      passwordChanges: true,
      loginAlerts: true
    },
    social: {
      email: false,
      push: true,
      sms: false,
      wishlistShared: true,
      friendActivity: false,
      reviews: true,
      recommendations: true
    }
  })

  const [settings, setSettings] = useState({
    quietHours: true,
    quietStart: '22:00',
    quietEnd: '08:00',
    sound: true,
    vibration: true,
    badge: true,
    preview: false,
    frequency: 'instant'
  })

  const toggleCategory = (category, type) => {
    setNotifications(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [type]: !prev[category][type]
      }
    }))
  }

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const notificationCategories = [
    {
      id: 'orders',
      title: 'Order Updates',
      description: 'Get notified about your order status',
      icon: ShoppingBag,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: [
        { key: 'orderConfirmation', label: 'Order Confirmation', desc: 'When order is placed' },
        { key: 'orderShipped', label: 'Order Shipped', desc: 'When order is dispatched' },
        { key: 'orderDelivered', label: 'Order Delivered', desc: 'When order is delivered' },
        { key: 'orderCancelled', label: 'Order Cancelled', desc: 'When order is cancelled' },
        { key: 'returnUpdates', label: 'Return Updates', desc: 'Return and refund status' }
      ]
    },
    {
      id: 'offers',
      title: 'Offers & Deals',
      description: 'Stay updated with the best deals',
      icon: Percent,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      items: [
        { key: 'flashSales', label: 'Flash Sales', desc: 'Limited time offers' },
        { key: 'personalizedOffers', label: 'Personalized Offers', desc: 'Deals just for you' },
        { key: 'newArrivals', label: 'New Arrivals', desc: 'Latest products' },
        { key: 'priceDrops', label: 'Price Drops', desc: 'When wishlist items go on sale' },
        { key: 'stockAlerts', label: 'Stock Alerts', desc: 'When items are back in stock' }
      ]
    },
    {
      id: 'account',
      title: 'Account Security',
      description: 'Important account notifications',
      icon: Bell,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      items: [
        { key: 'securityAlerts', label: 'Security Alerts', desc: 'Suspicious activity' },
        { key: 'passwordChanges', label: 'Password Changes', desc: 'When password is updated' },
        { key: 'loginAlerts', label: 'Login Alerts', desc: 'New device logins' },
        { key: 'profileUpdates', label: 'Profile Updates', desc: 'Profile changes confirmation' }
      ]
    },
    {
      id: 'social',
      title: 'Social & Reviews',
      description: 'Social shopping notifications',
      icon: MessageSquare,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      items: [
        { key: 'wishlistShared', label: 'Wishlist Shared', desc: 'When someone shares wishlist' },
        { key: 'friendActivity', label: 'Friend Activity', desc: 'Friends shopping activity' },
        { key: 'reviews', label: 'Review Reminders', desc: 'Rate your purchases' },
        { key: 'recommendations', label: 'Recommendations', desc: 'Product suggestions' }
      ]
    }
  ]

  const enabledCount = Object.values(notifications).reduce((total, category) => {
    return total + Object.values(category).filter(val => typeof val === 'boolean' && val).length
  }, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Control what notifications you receive and how
          </p>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            {enabledCount}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Active Notifications</div>
        </div>
      </div>

      {/* Quick Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Notification Preferences
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Volume2 size={20} className="text-gray-600 dark:text-gray-400" />
              <span className="text-gray-900 dark:text-white">Sound</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSetting('sound')}
              className={`
                relative w-12 h-6 rounded-full transition-colors
                ${settings.sound ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}
              `}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-md"
                animate={{
                  x: settings.sound ? 26 : 2,
                  y: 2
                }}
                transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              />
            </motion.button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Vibrate size={20} className="text-gray-600 dark:text-gray-400" />
              <span className="text-gray-900 dark:text-white">Vibration</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSetting('vibration')}
              className={`
                relative w-12 h-6 rounded-full transition-colors
                ${settings.vibration ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}
              `}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-md"
                animate={{
                  x: settings.vibration ? 26 : 2,
                  y: 2
                }}
                transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              />
            </motion.button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Clock size={20} className="text-gray-600 dark:text-gray-400" />
              <span className="text-gray-900 dark:text-white">Quiet Hours</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSetting('quietHours')}
              className={`
                relative w-12 h-6 rounded-full transition-colors
                ${settings.quietHours ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}
              `}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-md"
                animate={{
                  x: settings.quietHours ? 26 : 2,
                  y: 2
                }}
                transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              />
            </motion.button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bell size={20} className="text-gray-600 dark:text-gray-400" />
              <span className="text-gray-900 dark:text-white">Badge</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSetting('badge')}
              className={`
                relative w-12 h-6 rounded-full transition-colors
                ${settings.badge ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}
              `}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-md"
                animate={{
                  x: settings.badge ? 26 : 2,
                  y: 2
                }}
                transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              />
            </motion.button>
          </div>
        </div>

        {settings.quietHours && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
          >
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Start Time
                </label>
                <input
                  type="time"
                  value={settings.quietStart}
                  onChange={(e) => setSettings(prev => ({ ...prev, quietStart: e.target.value }))}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  End Time
                </label>
                <input
                  type="time"
                  value={settings.quietEnd}
                  onChange={(e) => setSettings(prev => ({ ...prev, quietEnd: e.target.value }))}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white"
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Notification Categories */}
      <div className="space-y-6">
        {notificationCategories.map((category, index) => {
          const Icon = category.icon
          
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl ${category.bgColor}`}>
                    <Icon size={24} className={category.color} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">{category.description}</p>
                  </div>
                </div>
                
                {/* Channel Toggles */}
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleCategory(category.id, 'email')}
                      className={`
                        p-2 rounded-lg border-2 transition-all
                        ${notifications[category.id].email
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                        }
                      `}
                    >
                      <Mail size={16} className={notifications[category.id].email ? 'text-primary-500' : 'text-gray-400'} />
                    </motion.button>
                    <div className="text-xs text-gray-500 mt-1">Email</div>
                  </div>
                  
                  <div className="text-center">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleCategory(category.id, 'push')}
                      className={`
                        p-2 rounded-lg border-2 transition-all
                        ${notifications[category.id].push
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                        }
                      `}
                    >
                      <Bell size={16} className={notifications[category.id].push ? 'text-primary-500' : 'text-gray-400'} />
                    </motion.button>
                    <div className="text-xs text-gray-500 mt-1">Push</div>
                  </div>
                  
                  <div className="text-center">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleCategory(category.id, 'sms')}
                      className={`
                        p-2 rounded-lg border-2 transition-all
                        ${notifications[category.id].sms
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                        }
                      `}
                    >
                      <MessageSquare size={16} className={notifications[category.id].sms ? 'text-primary-500' : 'text-gray-400'} />
                    </motion.button>
                    <div className="text-xs text-gray-500 mt-1">SMS</div>
                  </div>
                </div>
              </div>

              {/* Category Items */}
              <div className="space-y-3">
                {category.items.map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{item.label}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</div>
                    </div>
                    
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleCategory(category.id, item.key)}
                      className={`
                        relative w-12 h-6 rounded-full transition-colors
                        ${notifications[category.id][item.key] ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}
                      `}
                    >
                      <motion.div
                        className="w-5 h-5 bg-white rounded-full shadow-md"
                        animate={{
                          x: notifications[category.id][item.key] ? 26 : 2,
                          y: 2
                        }}
                        transition={{ type: 'spring', stiffness: 700, damping: 30 }}
                      />
                    </motion.button>
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium shadow-lg"
        >
          Save Notification Settings
        </motion.button>
      </div>
    </div>
  )
}

export default NotificationsManager