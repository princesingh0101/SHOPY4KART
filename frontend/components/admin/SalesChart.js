'use client'

import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, BarChart3 } from 'lucide-react'

const SalesChart = ({ timeRange }) => {
  // Sample data for different time ranges
  const salesData = {
    '1d': [
      { time: '00:00', sales: 45000 },
      { time: '04:00', sales: 12000 },
      { time: '08:00', sales: 78000 },
      { time: '12:00', sales: 156000 },
      { time: '16:00', sales: 234000 },
      { time: '20:00', sales: 189000 },
      { time: '24:00', sales: 145000 }
    ],
    '7d': [
      { time: 'Mon', sales: 890000 },
      { time: 'Tue', sales: 1200000 },
      { time: 'Wed', sales: 1100000 },
      { time: 'Thu', sales: 1350000 },
      { time: 'Fri', sales: 1580000 },
      { time: 'Sat', sales: 1890000 },
      { time: 'Sun', sales: 1650000 }
    ],
    '30d': [
      { time: 'Week 1', sales: 8900000 },
      { time: 'Week 2', sales: 12000000 },
      { time: 'Week 3', sales: 11000000 },
      { time: 'Week 4', sales: 13500000 }
    ]
  }

  const currentData = salesData[timeRange] || salesData['7d']
  const maxSales = Math.max(...currentData.map(d => d.sales))
  
  const totalSales = currentData.reduce((sum, item) => sum + item.sales, 0)
  const avgSales = totalSales / currentData.length

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Sales Analytics
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Revenue overview for the selected period
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              ₹{(totalSales / 100000).toFixed(1)}L
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Sales</div>
          </div>
          <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
            <BarChart3 size={24} className="text-primary-600 dark:text-primary-400" />
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64">
        <div className="flex items-end justify-between h-full space-x-2">
          {currentData.map((item, index) => {
            const height = (item.sales / maxSales) * 100
            
            return (
              <motion.div
                key={index}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex-1 relative group cursor-pointer"
              >
                <div 
                  className="bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg w-full hover:from-primary-700 hover:to-primary-500 transition-colors"
                  style={{ height: '100%' }}
                />
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-gray-900 text-white text-xs rounded-lg py-2 px-3 whitespace-nowrap">
                    <div className="font-medium">₹{(item.sales / 1000).toFixed(0)}K</div>
                    <div className="text-gray-400">{item.time}</div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* X-axis labels */}
        <div className="flex justify-between mt-4 text-xs text-gray-600 dark:text-gray-400">
          {currentData.map((item, index) => (
            <span key={index} className="flex-1 text-center">
              {item.time}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="text-lg font-bold text-gray-900 dark:text-white">
            ₹{(avgSales / 1000).toFixed(0)}K
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Average</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-green-600 dark:text-green-400">
            ₹{(Math.max(...currentData.map(d => d.sales)) / 1000).toFixed(0)}K
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Peak</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-primary-600 dark:text-primary-400 flex items-center justify-center space-x-1">
            <TrendingUp size={16} />
            <span>23.5%</span>
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Growth</div>
        </div>
      </div>
    </div>
  )
}

export default SalesChart