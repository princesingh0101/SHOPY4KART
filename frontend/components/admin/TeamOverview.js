'use client'

import { motion } from 'framer-motion'
import { Users, Crown, Shield, User, Award, TrendingUp } from 'lucide-react'

const TeamOverview = () => {
  const teamStats = [
    {
      role: 'Super Admin',
      count: 1,
      icon: Crown,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30'
    },
    {
      role: 'Managers',
      count: 8,
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      role: 'Developers',
      count: 24,
      icon: User,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      role: 'Other Staff',
      count: 14,
      icon: Users,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30'
    }
  ]

  const topPerformers = [
    {
      id: 1,
      name: 'Prince Kumar',
      role: 'Super Admin',
      performance: 98,
      projects: 5,
      avatar: null
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Engineering Manager',
      performance: 95,
      projects: 8,
      avatar: null
    },
    {
      id: 3,
      name: 'Rahul Verma',
      role: 'Senior Developer',
      performance: 92,
      projects: 12,
      avatar: null
    },
    {
      id: 4,
      name: 'Sneha Patel',
      role: 'Marketing Manager',
      performance: 88,
      projects: 6,
      avatar: null
    }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Team Overview
        </h3>
        <motion.button
          whileHover={{ scale: 1.02 }}
          className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
        >
          View All
        </motion.button>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {teamStats.map((stat, index) => {
          const Icon = stat.icon
          
          return (
            <motion.div
              key={stat.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon size={16} className={stat.color} />
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  {stat.count}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {stat.role}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Top Performers */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-4">
          Top Performers
        </h4>
        <div className="space-y-3">
          {topPerformers.map((performer, index) => (
            <motion.div
              key={performer.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              {/* Avatar */}
              <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                {performer.avatar ? (
                  <img 
                    src={performer.avatar} 
                    alt={performer.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <User size={16} className="text-gray-400" />
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <h5 className="font-medium text-gray-900 dark:text-white text-sm truncate">
                    {performer.name}
                  </h5>
                  {performer.role === 'Super Admin' && (
                    <Crown size={12} className="text-purple-600" />
                  )}
                  {performer.role.includes('Manager') && (
                    <Shield size={12} className="text-blue-600" />
                  )}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {performer.role}
                </p>
              </div>

              {/* Performance */}
              <div className="text-right">
                <div className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                  <Award size={12} />
                  <span className="text-sm font-medium">{performer.performance}%</span>
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {performer.projects} projects
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Summary */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
            <TrendingUp size={16} />
            <span className="font-medium">Team Performance: 93.2%</span>
          </div>
          <div className="text-gray-600 dark:text-gray-400">
            47 Active Members
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamOverview