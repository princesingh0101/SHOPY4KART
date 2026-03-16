'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MapPin, Plus, Edit, Trash2, Home, Building, 
  Star, Check, Navigation, Phone
} from 'lucide-react'

const AddressManager = () => {
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'home',
      title: 'Home',
      name: 'Prince Kumar',
      phone: '+91 98765 43210',
      address: '123, MG Road, Bangalore, Karnataka 560001',
      landmark: 'Near Metro Station',
      pincode: '560001',
      isDefault: true
    },
    {
      id: 2,
      type: 'work',
      title: 'Office',
      name: 'Prince Kumar',
      phone: '+91 98765 43210',
      address: 'Frust Corporation India Pvt. Ltd., Tech Park, Whitefield, Bangalore 560066',
      landmark: 'Building B, Floor 5',
      pincode: '560066',
      isDefault: false
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)

  const addressTypes = [
    { id: 'home', label: 'Home', icon: Home, color: 'text-blue-600' },
    { id: 'work', label: 'Work', icon: Building, color: 'text-green-600' },
    { id: 'other', label: 'Other', icon: MapPin, color: 'text-purple-600' }
  ]

  const setDefaultAddress = (id) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })))
  }

  const deleteAddress = (id) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Saved Addresses</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your delivery addresses for faster checkout
          </p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <Plus size={16} />
          <span>Add Address</span>
        </motion.button>
      </div>

      {/* Address List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {addresses.map((address) => {
            const typeInfo = addressTypes.find(type => type.id === address.type)
            const Icon = typeInfo?.icon || MapPin
            
            return (
              <motion.div
                key={address.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`
                  bg-white dark:bg-gray-800 rounded-xl border-2 p-6 transition-all hover:shadow-lg
                  ${address.isDefault ? 'border-primary-500' : 'border-gray-200 dark:border-gray-700'}
                `}
              >
                {/* Address Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      address.isDefault ? 'bg-primary-100 dark:bg-primary-900/30' : 'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      <Icon size={20} className={typeInfo?.color || 'text-gray-600'} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
                        <span>{address.title}</span>
                        {address.isDefault && (
                          <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 text-xs rounded-full flex items-center space-x-1">
                            <Star size={12} />
                            <span>Default</span>
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{address.name}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setEditingAddress(address)}
                      className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                    >
                      <Edit size={16} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => deleteAddress(address.id)}
                      className="p-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </motion.button>
                  </div>
                </div>

                {/* Address Details */}
                <div className="space-y-2 mb-4">
                  <p className="text-gray-900 dark:text-white">{address.address}</p>
                  {address.landmark && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Landmark: {address.landmark}
                    </p>
                  )}
                  <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>PIN: {address.pincode}</span>
                    <span className="flex items-center space-x-1">
                      <Phone size={12} />
                      <span>{address.phone}</span>
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-3">
                  {!address.isDefault && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setDefaultAddress(address.id)}
                      className="flex-1 px-4 py-2 border border-primary-600 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                    >
                      Set as Default
                    </motion.button>
                  )}
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Deliver Here
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {/* Add New Address Card */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddForm(true)}
          className="bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 flex flex-col items-center justify-center hover:border-primary-400 transition-colors"
        >
          <Plus size={32} className="text-gray-400 mb-3" />
          <h3 className="font-medium text-gray-900 dark:text-white">Add New Address</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            Save time on your next order
          </p>
        </motion.button>
      </div>

      {/* Add Address Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Add New Address
            </h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setShowAddForm(false)}
              className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              ✕
            </motion.button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Complete Address *
              </label>
              <textarea
                rows={3}
                placeholder="House/Flat/Office No, Building Name, Road Name, Area"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Landmark
                </label>
                <input
                  type="text"
                  placeholder="Near Metro Station, Mall, etc."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  PIN Code *
                </label>
                <input
                  type="text"
                  placeholder="560001"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Address Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                {addressTypes.map((type) => (
                  <motion.button
                    key={type.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center space-x-2 p-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 transition-colors"
                  >
                    <type.icon size={16} className={type.color} />
                    <span className="text-gray-900 dark:text-white">{type.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Save Address
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowAddForm(false)}
                className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Quick Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-center space-x-3 mb-3">
          <Navigation className="text-blue-600 dark:text-blue-400" size={24} />
          <h3 className="font-semibold text-gray-900 dark:text-white">Address Tips</h3>
        </div>
        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>• Add multiple addresses for home, work, and other locations</li>
          <li>• Set a default address for faster checkout</li>
          <li>• Include clear landmarks for easy delivery</li>
          <li>• Verify PIN codes for accurate delivery estimates</li>
        </ul>
      </div>
    </div>
  )
}

export default AddressManager