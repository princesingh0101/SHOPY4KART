'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  CreditCard, Plus, Edit, Trash2, Shield, Star,
  Wallet, Smartphone, Building2, Check, AlertCircle
} from 'lucide-react'

const PaymentMethods = () => {
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: 'card',
      name: 'HDFC Credit Card',
      last4: '4532',
      brand: 'Visa',
      expiry: '12/26',
      default: true,
      verified: true
    },
    {
      id: 2,
      type: 'upi',
      name: 'PhonePe UPI',
      upiId: 'prince@paytm',
      default: false,
      verified: true
    },
    {
      id: 3,
      type: 'wallet',
      name: 'Paytm Wallet',
      balance: 2500,
      default: false,
      verified: true
    }
  ])

  const [showAddMethod, setShowAddMethod] = useState(false)

  const paymentTypes = [
    { 
      id: 'card', 
      name: 'Credit/Debit Card', 
      icon: CreditCard, 
      color: 'text-blue-600',
      popular: true 
    },
    { 
      id: 'upi', 
      name: 'UPI', 
      icon: Smartphone, 
      color: 'text-green-600',
      popular: true 
    },
    { 
      id: 'wallet', 
      name: 'Digital Wallet', 
      icon: Wallet, 
      color: 'text-purple-600',
      popular: true 
    },
    { 
      id: 'netbanking', 
      name: 'Net Banking', 
      icon: Building2, 
      color: 'text-orange-600',
      popular: false 
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Payment Methods</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your payment options for faster checkout
          </p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddMethod(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <Plus size={16} />
          <span>Add Method</span>
        </motion.button>
      </div>

      {/* Payment Methods List */}
      <div className="space-y-4">
        {paymentMethods.map((method) => (
          <motion.div
            key={method.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {method.type === 'card' && <CreditCard className="text-blue-600" size={24} />}
                {method.type === 'upi' && <Smartphone className="text-green-600" size={24} />}
                {method.type === 'wallet' && <Wallet className="text-purple-600" size={24} />}
                
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {method.name}
                    </h3>
                    {method.default && (
                      <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 text-xs rounded-full">
                        Default
                      </span>
                    )}
                    {method.verified && (
                      <Check size={16} className="text-green-500" />
                    )}
                  </div>
                  
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {method.type === 'card' && `•••• •••• •••• ${method.last4} • Expires ${method.expiry}`}
                    {method.type === 'upi' && method.upiId}
                    {method.type === 'wallet' && `Balance: ₹${method.balance?.toLocaleString()}`}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                >
                  <Edit size={16} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="p-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                >
                  <Trash2 size={16} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Payment Method */}
      {showAddMethod && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Add Payment Method
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {paymentTypes.map((type) => (
              <motion.button
                key={type.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary-300 dark:hover:border-primary-600 text-center"
              >
                <type.icon size={32} className={`${type.color} mx-auto mb-2`} />
                <div className="font-medium text-gray-900 dark:text-white text-sm">{type.name}</div>
                {type.popular && (
                  <div className="text-xs text-primary-600 dark:text-primary-400 mt-1">Popular</div>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Security Info */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
        <div className="flex items-center space-x-3">
          <Shield className="text-green-600 dark:text-green-400" size={24} />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Your payments are secure</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              All payment information is encrypted and stored securely. We never share your financial details.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentMethods