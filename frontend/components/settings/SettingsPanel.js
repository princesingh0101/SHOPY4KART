'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Settings, User, Bell, Shield, Heart, MapPin, CreditCard, 
  Truck, Globe, Moon, Sun, Smartphone, Monitor, X, ChevronRight,
  Eye, EyeOff, Edit, Save, Camera, Key, Gift, Zap, Info
} from 'lucide-react'
import OrderManagement from './OrderManagement'
import WishlistManager from './WishlistManager'
import CouponsManager from './CouponsManager'
import AdvancedFeatures from './AdvancedFeatures'
import NotificationsManager from './NotificationsManager'
import PrivacySecurity from './PrivacySecurity'
import PaymentMethods from './PaymentMethods'
import AddressManager from './AddressManager'
import LanguageRegion from './LanguageRegion'
import AboutShopy4Kart from './AboutShopy4Kart'
import { useTheme } from '@/contexts/ThemeContext'
import { useAuth } from '@/contexts/AuthContext'

const SettingsPanel = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('account')
  const [showPassword, setShowPassword] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()

  const tabs = [
    { id: 'account', label: 'My Account', icon: User, color: 'bg-blue-500' },
    { id: 'orders', label: 'My Orders', icon: Truck, color: 'bg-indigo-500' },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, color: 'bg-pink-500' },
    { id: 'coupons', label: 'Coupons & Offers', icon: Gift, color: 'bg-green-500' },
    { id: 'advanced', label: 'Advanced Features', icon: Zap, color: 'bg-purple-500' },
    { id: 'notifications', label: 'Notifications', icon: Bell, color: 'bg-orange-500' },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield, color: 'bg-red-500' },
    { id: 'addresses', label: 'Addresses', icon: MapPin, color: 'bg-teal-500' },
    { id: 'payments', label: 'Payment Methods', icon: CreditCard, color: 'bg-cyan-500' },
    { id: 'appearance', label: 'Appearance', icon: theme === 'dark' ? Moon : Sun, color: 'bg-yellow-500' },
    { id: 'language', label: 'Language & Region', icon: Globe, color: 'bg-emerald-500' },
    { id: 'about', label: 'About Shopy4Kart', icon: Info, color: 'bg-violet-500' },
  ]

  const renderAccountSettings = () => (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-2xl p-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user?.username?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute -bottom-1 -right-1 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg"
            >
              <Camera size={14} className="text-gray-600 dark:text-gray-400" />
            </motion.button>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {user?.username || 'Guest User'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{user?.email || 'guest@example.com'}</p>
            <div className="flex items-center mt-2 space-x-2">
              <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded-full text-xs font-medium">
                ✓ Verified
              </span>
              <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 px-2 py-1 rounded-full text-xs font-medium">
                ⭐ Premium Member
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Details */}
      <div className="space-y-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                defaultValue={user?.username || ''}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter your full name"
              />
            </div>
            <Edit size={16} className="text-gray-400 ml-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                defaultValue={user?.email || ''}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter your email"
              />
            </div>
            <Edit size={16} className="text-gray-400 ml-4" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                defaultValue="+91 98765 43210"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter your phone number"
              />
            </div>
            <Edit size={16} className="text-gray-400 ml-4" />
          </div>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-medium transition-colors"
      >
        Save Changes
      </motion.button>
    </div>
  )

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Theme Preferences
        </h3>
        
        <div className="space-y-3">
          {[
            { id: 'light', label: 'Light Mode', icon: Sun, desc: 'Clean and bright interface' },
            { id: 'dark', label: 'Dark Mode', icon: Moon, desc: 'Easy on the eyes' },
            { id: 'system', label: 'System Default', icon: Monitor, desc: 'Follows your device setting' }
          ].map((themeOption) => (
            <motion.div
              key={themeOption.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => themeOption.id !== 'system' && toggleTheme()}
              className={`
                p-4 rounded-xl border cursor-pointer transition-all
                ${theme === themeOption.id 
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                }
              `}
            >
              <div className="flex items-center space-x-3">
                <div className={`
                  p-2 rounded-lg 
                  ${theme === themeOption.id ? 'bg-primary-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}
                `}>
                  <themeOption.icon size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">{themeOption.label}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{themeOption.desc}</p>
                </div>
                {theme === themeOption.id && (
                  <div className="w-4 h-4 bg-primary-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Display Settings
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">Animations</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Enable smooth transitions</p>
            </div>
            <div className="relative">
              <input type="checkbox" defaultChecked className="sr-only" />
              <div className="w-12 h-6 bg-primary-500 rounded-full flex items-center px-1">
                <div className="w-4 h-4 bg-white rounded-full transition-transform translate-x-6"></div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">Reduced Motion</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Minimize animations for accessibility</p>
            </div>
            <div className="relative">
              <input type="checkbox" className="sr-only" />
              <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center px-1">
                <div className="w-4 h-4 bg-white rounded-full transition-transform"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'account':
        return renderAccountSettings()
      case 'orders':
        return <OrderManagement />
      case 'wishlist':
        return <WishlistManager />
      case 'coupons':
        return <CouponsManager />
      case 'advanced':
        return <AdvancedFeatures />
      case 'notifications':
        return <NotificationsManager />
      case 'privacy':
        return <PrivacySecurity />
      case 'payments':
        return <PaymentMethods />
      case 'addresses':
        return <AddressManager />
      case 'language':
        return <LanguageRegion />
      case 'about':
        return <AboutShopy4Kart />
      case 'appearance':
        return renderAppearanceSettings()
      default:
        return (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🚧</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Coming Soon
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              This section is under development
            </p>
          </div>
        )
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Settings Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-4xl bg-white dark:bg-gray-900 z-50 flex shadow-2xl"
          >
            {/* Sidebar */}
            <div className="w-80 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
              {/* Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary-500 rounded-lg">
                      <Settings size={24} className="text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Settings
                    </h2>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <X size={20} className="text-gray-600 dark:text-gray-400" />
                  </motion.button>
                </div>
              </div>

              {/* Navigation */}
              <div className="p-4">
                {tabs.map((tab) => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      w-full flex items-center space-x-3 p-3 rounded-xl mb-2 transition-all text-left
                      ${activeTab === tab.id 
                        ? 'bg-primary-500 text-white shadow-lg' 
                        : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }
                    `}
                  >
                    <div className={`p-2 rounded-lg ${activeTab === tab.id ? 'bg-white/20' : tab.color}`}>
                      <tab.icon size={16} className={activeTab === tab.id ? 'text-white' : 'text-white'} />
                    </div>
                    <span className="font-medium">{tab.label}</span>
                    <ChevronRight size={16} className="ml-auto" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col">
              {/* Content Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {tabs.find(t => t.id === activeTab)?.label}
                </h3>
              </div>

              {/* Content Body */}
              <div className="flex-1 p-6 overflow-y-auto">
                {renderContent()}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default SettingsPanel