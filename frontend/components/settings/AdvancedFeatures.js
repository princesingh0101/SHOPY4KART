'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Zap, Brain, Shield, Smartphone, Mic, Eye, Gamepad2,
  Fingerprint, Palette, Globe, Clock, Target, Sparkles,
  BarChart, Users, MessageSquare, Award, Headphones
} from 'lucide-react'

const AdvancedFeatures = () => {
  const [features, setFeatures] = useState({
    aiAssistant: true,
    voiceSearch: false,
    smartRecommendations: true,
    biometricAuth: false,
    darkModeAuto: true,
    gestureControls: false,
    personalShopper: true,
    priceAlerts: true,
    socialShopping: false,
    gamification: true,
    ar3dView: false,
    instantCheckout: true,
    voiceOrders: false,
    smartFilters: true,
    communityReviews: true,
    expertConsultation: false,
    loyaltyProgram: true,
    sustainabilityScore: true
  })

  const featureCategories = [
    {
      title: '🤖 AI & Intelligence',
      features: [
        {
          key: 'aiAssistant',
          title: 'AI Shopping Assistant',
          description: 'Get personalized product recommendations and instant answers',
          icon: Brain,
          premium: false,
          beta: false
        },
        {
          key: 'smartRecommendations',
          title: 'Smart Recommendations',
          description: 'ML-powered product suggestions based on your preferences',
          icon: Target,
          premium: false,
          beta: false
        },
        {
          key: 'smartFilters',
          title: 'Intelligent Filters',
          description: 'Auto-suggest filters based on your shopping patterns',
          icon: BarChart,
          premium: true,
          beta: false
        }
      ]
    },
    {
      title: '🎙️ Voice & Audio',
      features: [
        {
          key: 'voiceSearch',
          title: 'Voice Search',
          description: 'Search products using voice commands',
          icon: Mic,
          premium: false,
          beta: true
        },
        {
          key: 'voiceOrders',
          title: 'Voice Ordering',
          description: 'Place orders hands-free with voice commands',
          icon: Headphones,
          premium: true,
          beta: true
        }
      ]
    },
    {
      title: '🔒 Security & Authentication',
      features: [
        {
          key: 'biometricAuth',
          title: 'Biometric Login',
          description: 'Login using fingerprint or face recognition',
          icon: Fingerprint,
          premium: true,
          beta: false
        },
        {
          key: 'smartSecurity',
          title: 'Smart Security',
          description: 'AI-powered fraud detection and account protection',
          icon: Shield,
          premium: true,
          beta: false
        }
      ]
    },
    {
      title: '📱 Mobile & Gestures',
      features: [
        {
          key: 'gestureControls',
          title: 'Gesture Navigation',
          description: 'Navigate using swipe gestures and touch controls',
          icon: Smartphone,
          premium: false,
          beta: true
        },
        {
          key: 'instantCheckout',
          title: 'One-Tap Checkout',
          description: 'Complete purchases with a single tap',
          icon: Zap,
          premium: false,
          beta: false
        }
      ]
    },
    {
      title: '🛍️ Shopping Experience',
      features: [
        {
          key: 'personalShopper',
          title: 'Personal Shopper',
          description: 'Dedicated shopping assistant for curated recommendations',
          icon: Users,
          premium: true,
          beta: false
        },
        {
          key: 'ar3dView',
          title: 'AR Product View',
          description: 'View products in 3D and augmented reality',
          icon: Eye,
          premium: true,
          beta: true
        },
        {
          key: 'socialShopping',
          title: 'Social Shopping',
          description: 'Shop together with friends and get their opinions',
          icon: MessageSquare,
          premium: false,
          beta: true
        }
      ]
    },
    {
      title: '🎮 Engagement & Rewards',
      features: [
        {
          key: 'gamification',
          title: 'Shopping Games',
          description: 'Earn points, badges, and rewards for shopping',
          icon: Gamepad2,
          premium: false,
          beta: false
        },
        {
          key: 'loyaltyProgram',
          title: 'Premium Loyalty',
          description: 'Advanced tier-based loyalty program with exclusive benefits',
          icon: Award,
          premium: true,
          beta: false
        }
      ]
    },
    {
      title: '🌱 Smart Features',
      features: [
        {
          key: 'priceAlerts',
          title: 'Smart Price Alerts',
          description: 'Get notified when prices drop on your wishlist items',
          icon: Clock,
          premium: false,
          beta: false
        },
        {
          key: 'sustainabilityScore',
          title: 'Eco-Friendly Score',
          description: 'See environmental impact ratings for products',
          icon: Globe,
          premium: false,
          beta: false
        },
        {
          key: 'expertConsultation',
          title: 'Expert Consultation',
          description: 'Get advice from product experts via video call',
          icon: Sparkles,
          premium: true,
          beta: true
        }
      ]
    }
  ]

  const toggleFeature = (featureKey) => {
    setFeatures(prev => ({
      ...prev,
      [featureKey]: !prev[featureKey]
    }))
  }

  const enabledCount = Object.values(features).filter(Boolean).length
  const totalCount = Object.keys(features).length
  const premiumCount = featureCategories
    .flatMap(cat => cat.features)
    .filter(feature => feature.premium && features[feature.key])
    .length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Advanced Features</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Customize your shopping experience with cutting-edge features
          </p>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            {enabledCount}/{totalCount}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Features Enabled</div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Zap className="text-blue-600 dark:text-blue-400" size={24} />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{enabledCount}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Features</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Award className="text-purple-600 dark:text-purple-400" size={24} />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{premiumCount}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Premium Features</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Sparkles className="text-green-600 dark:text-green-400" size={24} />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {featureCategories.flatMap(cat => cat.features).filter(f => f.beta && features[f.key]).length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Beta Features</div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Categories */}
      <div className="space-y-6">
        {featureCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {category.title}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.features.map((feature) => {
                const Icon = feature.icon
                const isEnabled = features[feature.key]
                
                return (
                  <motion.div
                    key={feature.key}
                    whileHover={{ scale: 1.02 }}
                    className={`
                      relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer
                      ${isEnabled
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }
                    `}
                    onClick={() => toggleFeature(feature.key)}
                  >
                    {/* Feature Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`
                          p-2 rounded-lg
                          ${isEnabled
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                          }
                        `}>
                          <Icon size={20} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium text-gray-900 dark:text-white">
                              {feature.title}
                            </h4>
                            {feature.premium && (
                              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 py-1 text-xs rounded-full font-medium">
                                PRO
                              </span>
                            )}
                            {feature.beta && (
                              <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-2 py-1 text-xs rounded-full font-medium">
                                BETA
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      {/* Toggle Switch */}
                      <div className="relative">
                        <div className={`
                          w-12 h-6 rounded-full transition-colors duration-200
                          ${isEnabled ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}
                        `}>
                          <motion.div
                            className="w-5 h-5 bg-white rounded-full shadow-md"
                            animate={{
                              x: isEnabled ? 26 : 2,
                              y: 2
                            }}
                            transition={{ type: 'spring', stiffness: 700, damping: 30 }}
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Feature Description */}
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {feature.description}
                    </p>
                    
                    {/* Feature Benefits */}
                    {isEnabled && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg"
                      >
                        <div className="text-xs text-primary-700 dark:text-primary-300 font-medium">
                          ✨ Feature Active - Enhancing your shopping experience!
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Feature Recommendations */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <div className="flex items-center space-x-3 mb-4">
          <Sparkles className="text-purple-600 dark:text-purple-400" size={24} />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recommended for You
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900 dark:text-white">🚀 Popular Features</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• AI Shopping Assistant - 89% satisfaction</li>
              <li>• Smart Price Alerts - Save ₹2,500 avg</li>
              <li>• One-Tap Checkout - 3x faster orders</li>
            </ul>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900 dark:text-white">✨ New & Beta</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Voice Search - Just launched!</li>
              <li>• AR Product View - See before you buy</li>
              <li>• Expert Consultation - Get pro advice</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdvancedFeatures