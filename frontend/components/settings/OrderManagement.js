'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Package, Truck, CheckCircle, Clock, XCircle, RotateCcw,
  Star, MessageSquare, Download, Eye, Filter, Search,
  Calendar, MapPin, Phone, Mail, Receipt, RefreshCw
} from 'lucide-react'

const OrderManagement = () => {
  const [orders, setOrders] = useState([])
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)

  const orderTabs = [
    { id: 'all', label: 'All Orders', count: 12 },
    { id: 'processing', label: 'Processing', count: 2, icon: Clock },
    { id: 'shipped', label: 'Shipped', count: 3, icon: Truck },
    { id: 'delivered', label: 'Delivered', count: 6, icon: CheckCircle },
    { id: 'cancelled', label: 'Cancelled', count: 1, icon: XCircle },
    { id: 'returned', label: 'Returned', count: 0, icon: RotateCcw }
  ]

  const sampleOrders = [
    {
      id: 'ORD-2024-001',
      date: '2024-03-15',
      items: [
        { name: 'iPhone 15 Pro Max 256GB', price: 134900, quantity: 1, image: '/api/placeholder/60/60' }
      ],
      total: 134900,
      status: 'delivered',
      delivery: {
        address: 'Home - 123 MG Road, Bangalore, Karnataka 560001',
        date: '2024-03-18',
        carrier: 'Express Delivery'
      },
      payment: 'UPI',
      canReview: true,
      canReturn: true,
      returnDeadline: '2024-04-18'
    },
    {
      id: 'ORD-2024-002',
      date: '2024-03-20',
      items: [
        { name: 'Nike Air Max 270 React', price: 12995, quantity: 1, image: '/api/placeholder/60/60' },
        { name: 'Adidas Ultraboost 22', price: 17999, quantity: 1, image: '/api/placeholder/60/60' }
      ],
      total: 30994,
      status: 'shipped',
      delivery: {
        address: 'Office - Tech Park, Whitefield, Bangalore 560066',
        estimatedDate: '2024-03-23',
        carrier: 'Standard Delivery',
        tracking: 'TRK123456789'
      },
      payment: 'Credit Card'
    },
    {
      id: 'ORD-2024-003',
      date: '2024-03-22',
      items: [
        { name: 'MacBook Air M3 13-inch', price: 114900, quantity: 1, image: '/api/placeholder/60/60' }
      ],
      total: 114900,
      status: 'processing',
      delivery: {
        address: 'Home - 123 MG Road, Bangalore, Karnataka 560001',
        estimatedDate: '2024-03-25',
        carrier: 'Express Delivery'
      },
      payment: 'EMI'
    }
  ]

  useEffect(() => {
    setOrders(sampleOrders)
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
      case 'shipped': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
      case 'delivered': return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      case 'cancelled': return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
      case 'returned': return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing': return Clock
      case 'shipped': return Truck
      case 'delivered': return CheckCircle
      case 'cancelled': return XCircle
      case 'returned': return RotateCcw
      default: return Package
    }
  }

  const filteredOrders = orders.filter(order => {
    if (activeTab !== 'all' && order.status !== activeTab) return false
    if (searchQuery && !order.id.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))) {
      return false
    }
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Order Management</h2>
        <div className="flex items-center space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <Filter size={16} />
            <span>Filters</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            <Download size={16} />
            <span>Export Orders</span>
          </motion.button>
        </div>
      </div>

      {/* Search and Sort */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search orders by ID or product name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="amount_high">Amount: High to Low</option>
          <option value="amount_low">Amount: Low to High</option>
        </select>
      </div>

      {/* Order Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex space-x-8 overflow-x-auto">
          {orderTabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap
                ${activeTab === tab.id
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }
              `}
            >
              {tab.icon && <tab.icon size={16} />}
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
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredOrders.map((order, index) => {
            const StatusIcon = getStatusIcon(order.status)
            
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
              >
                {/* Order Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-900 dark:text-white">{order.id}</span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                        <StatusIcon size={12} className="inline mr-1" />
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Ordered on {new Date(order.date).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      ₹{order.total.toLocaleString('en-IN')}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      via {order.payment}
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-3 mb-4">
                  {order.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                        <Package size={24} className="text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">{item.name}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <span>Qty: {item.quantity}</span>
                          <span>₹{item.price.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                      {order.status === 'delivered' && order.canReview && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          className="flex items-center space-x-1 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-lg text-sm"
                        >
                          <Star size={14} />
                          <span>Rate</span>
                        </motion.button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Delivery Info */}
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 mb-4">
                  <div className="flex items-start space-x-3">
                    <MapPin size={16} className="text-gray-400 mt-1" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 dark:text-white">
                        {order.delivery.address}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {order.status === 'delivered' 
                          ? `Delivered on ${new Date(order.delivery.date).toLocaleDateString('en-IN')}`
                          : `Expected delivery: ${new Date(order.delivery.estimatedDate).toLocaleDateString('en-IN')}`
                        }
                      </div>
                      {order.delivery.tracking && (
                        <div className="text-sm text-primary-600 dark:text-primary-400 mt-1">
                          Tracking: {order.delivery.tracking}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <Eye size={16} />
                      <span>View Details</span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <Receipt size={16} />
                      <span>Invoice</span>
                    </motion.button>

                    {order.status === 'shipped' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        <Truck size={16} />
                        <span>Track Order</span>
                      </motion.button>
                    )}
                  </div>

                  <div className="flex items-center space-x-3">
                    {order.status === 'delivered' && order.canReturn && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center space-x-2 px-4 py-2 text-orange-600 dark:text-orange-400 border border-orange-300 dark:border-orange-600 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20"
                      >
                        <RotateCcw size={16} />
                        <span>Return</span>
                      </motion.button>
                    )}

                    {(order.status === 'processing' || order.status === 'shipped') && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center space-x-2 px-4 py-2 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <XCircle size={16} />
                        <span>Cancel</span>
                      </motion.button>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <RefreshCw size={16} />
                      <span>Reorder</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <Package size={48} className="text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No orders found</h3>
            <p className="text-gray-500 dark:text-gray-400">
              {searchQuery ? 'Try adjusting your search query.' : 'Start shopping to see your orders here!'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderManagement