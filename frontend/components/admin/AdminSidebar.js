'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter, usePathname } from 'next/navigation'
import {
  LayoutDashboard, Package, Users, ShoppingBag, BarChart3,
  Settings, UserPlus, Truck, Gift, Bell, Shield, Globe,
  FileText, CreditCard, Star, Zap, X, ChevronDown, Crown
} from 'lucide-react'

const AdminSidebar = ({ isOpen, onClose }) => {
  const router = useRouter()
  const pathname = usePathname()
  const [expandedMenus, setExpandedMenus] = useState(new Set(['products']))

  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/admin/dashboard',
      color: 'text-blue-600'
    },
    {
      id: 'products',
      label: 'Product Management',
      icon: Package,
      color: 'text-green-600',
      submenu: [
        { label: 'All Products', href: '/admin/products', icon: Package },
        { label: 'Add Product', href: '/admin/products/add', icon: UserPlus },
        { label: 'Categories', href: '/admin/products/categories', icon: FileText },
        { label: 'Inventory', href: '/admin/products/inventory', icon: BarChart3 },
        { label: 'Product Images', href: '/admin/products/images', icon: Star }
      ]
    },
    {
      id: 'employees',
      label: 'Employee Management',
      icon: Users,
      color: 'text-purple-600',
      submenu: [
        { label: 'All Employees', href: '/admin/employees', icon: Users },
        { label: 'Add Employee', href: '/admin/employees/add', icon: UserPlus },
        { label: 'Managers', href: '/admin/employees/managers', icon: Crown },
        { label: 'Teams', href: '/admin/employees/teams', icon: Shield },
        { label: 'Roles & Permissions', href: '/admin/employees/roles', icon: Settings }
      ]
    },
    {
      id: 'customers',
      label: 'Customer Management',
      icon: Users,
      color: 'text-orange-600',
      submenu: [
        { label: 'All Customers', href: '/admin/customers', icon: Users },
        { label: 'Customer Profiles', href: '/admin/customers/profiles', icon: Star },
        { label: 'Customer Support', href: '/admin/customers/support', icon: Bell },
        { label: 'Reviews & Feedback', href: '/admin/customers/reviews', icon: FileText }
      ]
    },
    {
      id: 'orders',
      label: 'Order Management',
      icon: ShoppingBag,
      color: 'text-indigo-600',
      submenu: [
        { label: 'All Orders', href: '/admin/orders', icon: ShoppingBag },
        { label: 'Pending Orders', href: '/admin/orders/pending', icon: Bell },
        { label: 'Shipping', href: '/admin/orders/shipping', icon: Truck },
        { label: 'Returns', href: '/admin/orders/returns', icon: FileText }
      ]
    },
    {
      id: 'analytics',
      label: 'Analytics & Reports',
      icon: BarChart3,
      color: 'text-cyan-600',
      submenu: [
        { label: 'Sales Analytics', href: '/admin/analytics/sales', icon: BarChart3 },
        { label: 'Customer Analytics', href: '/admin/analytics/customers', icon: Users },
        { label: 'Product Performance', href: '/admin/analytics/products', icon: Package },
        { label: 'Financial Reports', href: '/admin/analytics/financial', icon: CreditCard }
      ]
    },
    {
      id: 'marketing',
      label: 'Marketing & Promotions',
      icon: Gift,
      color: 'text-pink-600',
      submenu: [
        { label: 'Coupons & Offers', href: '/admin/marketing/coupons', icon: Gift },
        { label: 'Email Campaigns', href: '/admin/marketing/email', icon: Bell },
        { label: 'Social Media', href: '/admin/marketing/social', icon: Globe },
        { label: 'Banner Management', href: '/admin/marketing/banners', icon: Star }
      ]
    },
    {
      id: 'system',
      label: 'System Settings',
      icon: Settings,
      color: 'text-gray-600',
      submenu: [
        { label: 'General Settings', href: '/admin/settings/general', icon: Settings },
        { label: 'Payment Settings', href: '/admin/settings/payments', icon: CreditCard },
        { label: 'Security Settings', href: '/admin/settings/security', icon: Shield },
        { label: 'API Management', href: '/admin/settings/api', icon: Zap }
      ]
    }
  ]

  const toggleSubmenu = (menuId) => {
    const newExpanded = new Set(expandedMenus)
    if (newExpanded.has(menuId)) {
      newExpanded.delete(menuId)
    } else {
      newExpanded.add(menuId)
    }
    setExpandedMenus(newExpanded)
  }

  const isActive = (href) => {
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <>
      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        className="fixed lg:relative lg:translate-x-0 inset-y-0 left-0 z-50 w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-xl flex items-center justify-center">
              <Crown size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Admin Panel</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">Shopy4Kart</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="lg:hidden p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            <X size={20} />
          </motion.button>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <div className="space-y-2">
            {navigationItems.map((item) => (
              <div key={item.id}>
                {/* Main Menu Item */}
                <motion.div
                  whileHover={{ x: 4 }}
                  className={`
                    flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors
                    ${isActive(item.href || '') 
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }
                  `}
                  onClick={() => {
                    if (item.submenu) {
                      toggleSubmenu(item.id)
                    } else if (item.href) {
                      router.push(item.href)
                      onClose()
                    }
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <item.icon size={20} className={item.color} />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.submenu && (
                    <motion.div
                      animate={{ rotate: expandedMenus.has(item.id) ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={16} />
                    </motion.div>
                  )}
                </motion.div>

                {/* Submenu */}
                <AnimatePresence>
                  {item.submenu && expandedMenus.has(item.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-8 mt-2 space-y-1">
                        {item.submenu.map((subItem) => (
                          <motion.div
                            key={subItem.href}
                            whileHover={{ x: 4 }}
                            className={`
                              flex items-center space-x-3 p-2 rounded-lg cursor-pointer transition-colors text-sm
                              ${isActive(subItem.href)
                                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                                : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-600 dark:text-gray-400'
                              }
                            `}
                            onClick={() => {
                              router.push(subItem.href)
                              onClose()
                            }}
                          >
                            <subItem.icon size={16} />
                            <span>{subItem.label}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Frust Corporation India Pvt. Ltd.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Admin Dashboard v2.0
            </p>
          </div>
        </div>
      </motion.aside>
    </>
  )
}

export default AdminSidebar