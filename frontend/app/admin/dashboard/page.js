'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, Package, ShoppingBag, TrendingUp, DollarSign,
  Eye, UserPlus, Plus, Calendar, BarChart3, Filter,
  Search, Bell, Settings, LogOut, Crown
} from 'lucide-react'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminHeader from '@/components/admin/AdminHeader'
import DashboardStats from '@/components/admin/DashboardStats'
import RecentActivities from '@/components/admin/RecentActivities'
import SalesChart from '@/components/admin/SalesChart'
import TopProducts from '@/components/admin/TopProducts'
import TeamOverview from '@/components/admin/TeamOverview'

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalRevenue: 12500000,
      totalOrders: 8456,
      totalCustomers: 15234,
      totalProducts: 2847,
      activeEmployees: 47,
      pendingOrders: 234
    },
    revenueGrowth: 23.5,
    ordersGrowth: 12.8,
    customersGrowth: 18.2,
    productsGrowth: 5.4
  })

  const [timeRange, setTimeRange] = useState('7d')

  useEffect(() => {
    // Fetch dashboard data
    fetchDashboardData()
  }, [timeRange])

  const fetchDashboardData = async () => {
    try {
      // Simulate API call
      setTimeout(() => {
        setDashboardData(prev => ({
          ...prev,
          lastUpdated: new Date()
        }))
      }, 1000)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <AdminHeader 
          onMenuClick={() => setSidebarOpen(true)}
          title="Dashboard Overview"
        />
        
        {/* Dashboard Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 p-6">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Welcome back, Admin! 👋
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Here's what's happening with Shopy4Kart today.
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="1d">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="90d">Last 3 Months</option>
                </select>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={fetchDashboardData}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
                >
                  <TrendingUp size={16} />
                  <span>Refresh</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Dashboard Stats */}
          <DashboardStats data={dashboardData} />

          {/* Charts and Analytics */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            <div className="xl:col-span-2">
              <SalesChart timeRange={timeRange} />
            </div>
            <div>
              <TopProducts />
            </div>
          </div>

          {/* Activities and Team */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <RecentActivities />
            <TeamOverview />
          </div>
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard