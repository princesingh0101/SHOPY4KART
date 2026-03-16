'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Gift, Percent, Clock, Star, Copy, Check, Calendar,
  Tag, TrendingUp, Zap, Crown, Target, Sparkles
} from 'lucide-react'

const CouponsManager = () => {
  const [coupons, setCoupons] = useState([])
  const [activeTab, setActiveTab] = useState('available')
  const [copiedCode, setCopiedCode] = useState('')

  const sampleCoupons = [
    {
      id: 'FLASH50',
      title: 'Flash Sale Bonanza',
      description: 'Get 50% off on electronics',
      discount: '50% OFF',
      type: 'percentage',
      value: 50,
      minOrder: 25000,
      maxDiscount: 15000,
      validUntil: '2024-03-30',
      category: 'Electronics',
      status: 'available',
      tier: 'premium',
      usageCount: 245,
      maxUsage: 1000,
      isPersonal: false
    },
    {
      id: 'NEWUSER100',
      title: 'Welcome Bonus',
      description: 'First order discount for new users',
      discount: '₹100 OFF',
      type: 'fixed',
      value: 100,
      minOrder: 500,
      maxDiscount: 100,
      validUntil: '2024-04-15',
      category: 'All Categories',
      status: 'available',
      tier: 'standard',
      usageCount: 89,
      maxUsage: 100,
      isPersonal: true
    },
    {
      id: 'PREMIUM25',
      title: 'Premium Member Exclusive',
      description: '25% off for premium members only',
      discount: '25% OFF',
      type: 'percentage', 
      value: 25,
      minOrder: 5000,
      maxDiscount: 5000,
      validUntil: '2024-04-01',
      category: 'Fashion',
      status: 'available',
      tier: 'premium',
      usageCount: 67,
      maxUsage: 200,
      isPersonal: true
    },
    {
      id: 'EXPIRED20',
      title: 'Spring Sale',
      description: 'Spring collection discount',
      discount: '20% OFF',
      type: 'percentage',
      value: 20,
      minOrder: 2000,
      maxDiscount: 2000,
      validUntil: '2024-03-15',
      category: 'Fashion',
      status: 'expired',
      tier: 'standard',
      usageCount: 156,
      maxUsage: 300,
      isPersonal: false
    }
  ]

  useEffect(() => {
    setCoupons(sampleCoupons)
  }, [])

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(''), 2000)
  }

  const getTierColor = (tier) => {
    switch (tier) {
      case 'premium': return 'from-purple-500 to-pink-500'
      case 'gold': return 'from-yellow-500 to-orange-500'
      default: return 'from-blue-500 to-cyan-500'
    }
  }

  const getTierIcon = (tier) => {
    switch (tier) {
      case 'premium': return Crown
      case 'gold': return Star
      default: return Tag
    }
  }

  const filteredCoupons = coupons.filter(coupon => {
    if (activeTab === 'available') return coupon.status === 'available'
    if (activeTab === 'expired') return coupon.status === 'expired'
    if (activeTab === 'personal') return coupon.isPersonal
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Coupons & Offers</h2>
          <p className="text-gray-600 dark:text-gray-400">Save more with exclusive deals</p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-shadow"
        >
          <Sparkles size={16} className="inline mr-2" />
          Find More Coupons
        </motion.button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-500 rounded-lg">
              <Gift className="text-white" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {coupons.filter(c => c.status === 'available').length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Available</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-500 rounded-lg">
              <Percent className="text-white" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{coupons.reduce((acc, c) => acc + (c.type === 'fixed' ? c.value : c.maxDiscount), 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Savings</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-500 rounded-lg">
              <Crown className="text-white" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {coupons.filter(c => c.isPersonal).length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Personal</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-500 rounded-lg">
              <TrendingUp className="text-white" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {coupons.reduce((acc, c) => acc + c.usageCount, 0)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Times Used</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          {[
            { id: 'available', label: 'Available', count: coupons.filter(c => c.status === 'available').length },
            { id: 'personal', label: 'Personal', count: coupons.filter(c => c.isPersonal).length },
            { id: 'expired', label: 'Expired', count: coupons.filter(c => c.status === 'expired').length },
            { id: 'all', label: 'All Coupons', count: coupons.length }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setActiveTab(tab.id)}
              className={`
                py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2
                ${activeTab === tab.id
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }
              `}
            >
              <span>{tab.label}</span>
              <span className={`
                px-2 py-1 text-xs rounded-full
                ${activeTab === tab.id
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }
              `}>
                {tab.count}
              </span>
            </motion.button>
          ))}
        </nav>
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredCoupons.map((coupon, index) => {
            const TierIcon = getTierIcon(coupon.tier)
            const isExpired = coupon.status === 'expired'
            const isAlmostExpired = new Date(coupon.validUntil) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
            
            return (
              <motion.div
                key={coupon.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
                className={`
                  relative bg-white dark:bg-gray-800 rounded-2xl border-2 overflow-hidden
                  ${isExpired 
                    ? 'border-gray-200 dark:border-gray-700 opacity-60' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600'
                  }
                  transition-all duration-300 hover:shadow-xl
                `}
              >
                {/* Background Pattern */}
                <div className={`absolute inset-0 bg-gradient-to-br ${getTierColor(coupon.tier)} opacity-5`}></div>
                
                {/* Coupon Header */}
                <div className="relative p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${getTierColor(coupon.tier)}`}>
                        <TierIcon size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                          {coupon.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {coupon.description}
                        </p>
                      </div>
                    </div>
                    
                    {coupon.isPersonal && (
                      <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 px-2 py-1 rounded-full text-xs font-medium">
                        Personal
                      </span>
                    )}
                  </div>

                  {/* Discount Display */}
                  <div className="text-center py-4 mb-4">
                    <div className="text-4xl font-black text-transparent bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text">
                      {coupon.discount}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Min. order ₹{coupon.minOrder.toLocaleString('en-IN')}
                    </div>
                  </div>

                  {/* Coupon Code */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Coupon Code</div>
                        <div className="font-mono text-lg font-bold text-gray-900 dark:text-white">
                          {coupon.id}
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => copyToClipboard(coupon.id)}
                        disabled={isExpired}
                        className={`
                          flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors
                          ${isExpired
                            ? 'bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                            : 'bg-primary-600 hover:bg-primary-700 text-white'
                          }
                        `}
                      >
                        {copiedCode === coupon.id ? (
                          <>
                            <Check size={16} />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={16} />
                            <span>Copy</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Valid until:</span>
                      <span className={`font-medium ${isAlmostExpired && !isExpired ? 'text-orange-600 dark:text-orange-400' : 'text-gray-900 dark:text-white'}`}>
                        {new Date(coupon.validUntil).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Category:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{coupon.category}</span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Max discount:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        ₹{coupon.maxDiscount.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {/* Usage Progress */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-600 dark:text-gray-400">Usage:</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {coupon.usageCount}/{coupon.maxUsage}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(coupon.usageCount / coupon.maxUsage) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Expiry Warning */}
                  {isAlmostExpired && !isExpired && (
                    <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
                      <div className="flex items-center space-x-2 text-orange-800 dark:text-orange-300">
                        <Clock size={16} />
                        <span className="text-sm font-medium">Expires soon!</span>
                      </div>
                    </div>
                  )}

                  {isExpired && (
                    <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <div className="text-center text-red-800 dark:text-red-300 font-medium">
                        This coupon has expired
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {filteredCoupons.length === 0 && (
        <div className="text-center py-12">
          <Gift size={48} className="text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No coupons found</h3>
          <p className="text-gray-500 dark:text-gray-400">
            Check back later for new exciting offers!
          </p>
        </div>
      )}
    </div>
  )
}

export default CouponsManager