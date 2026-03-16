'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Shield, Lock, Eye, EyeOff, Key, Smartphone, 
  AlertTriangle, Check, X, Fingerprint, Activity,
  Globe, Database, UserCheck, Clock
} from 'lucide-react'

const PrivacySecurity = () => {
  const [settings, setSettings] = useState({
    twoFactorAuth: true,
    biometricLogin: false,
    sessionTimeout: 30,
    emailNotifications: true,
    loginAlerts: true,
    dataCollection: false,
    personalization: true,
    advertising: false,
    analytics: true,
    thirdPartySharing: false
  })

  const [sessions, setSessions] = useState([
    {
      id: 1,
      device: 'iPhone 15 Pro',
      location: 'Mumbai, India',
      lastActive: '2 minutes ago',
      current: true,
      ip: '192.168.1.100'
    },
    {
      id: 2,
      device: 'Chrome on Windows',
      location: 'Delhi, India',
      lastActive: '1 hour ago',
      current: false,
      ip: '192.168.1.102'
    }
  ])

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const securityScore = Object.values(settings).filter(val => 
    typeof val === 'boolean' && val
  ).length * 10

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Privacy & Security</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account security and privacy preferences
          </p>
        </div>
        
        <div className="text-right">
          <div className={`text-2xl font-bold ${
            securityScore >= 80 ? 'text-green-600' : 
            securityScore >= 60 ? 'text-yellow-600' : 'text-red-600'
          }`}>
            {securityScore}%
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Security Score</div>
        </div>
      </div>

      {/* Security Score Card */}
      <div className={`rounded-xl border-2 p-6 ${
        securityScore >= 80 ? 'border-green-500 bg-green-50 dark:bg-green-900/20' :
        securityScore >= 60 ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' :
        'border-red-500 bg-red-50 dark:bg-red-900/20'
      }`}>
        <div className="flex items-center space-x-4">
          <Shield size={32} className={
            securityScore >= 80 ? 'text-green-600' :
            securityScore >= 60 ? 'text-yellow-600' : 'text-red-600'
          } />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {securityScore >= 80 ? 'Excellent Security' :
               securityScore >= 60 ? 'Good Security' : 'Needs Improvement'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {securityScore >= 80 ? 'Your account is well protected' :
               securityScore >= 60 ? 'Consider enabling more security features' :
               'Your account needs better protection'}
            </p>
          </div>
          <div className="w-24 h-24 relative">
            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831 15.9155 15.9155 0 0 1 0-31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray={`${securityScore}, 100`}
                className={
                  securityScore >= 80 ? 'text-green-600' :
                  securityScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                }
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-gray-900 dark:text-white">{securityScore}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Authentication Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Authentication & Access
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Key className="text-blue-600 dark:text-blue-400" size={20} />
              <div>
                <div className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Extra security layer with SMS/email codes</div>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSetting('twoFactorAuth')}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.twoFactorAuth ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-md"
                animate={{ x: settings.twoFactorAuth ? 26 : 2, y: 2 }}
                transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              />
            </motion.button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Fingerprint className="text-purple-600 dark:text-purple-400" size={20} />
              <div>
                <div className="font-medium text-gray-900 dark:text-white">Biometric Login</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Use fingerprint or face recognition</div>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSetting('biometricLogin')}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.biometricLogin ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-md"
                animate={{ x: settings.biometricLogin ? 26 : 2, y: 2 }}
                transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              />
            </motion.button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="text-orange-600 dark:text-orange-400" size={20} />
              <div>
                <div className="font-medium text-gray-900 dark:text-white">Login Alerts</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Get notified of new device logins</div>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSetting('loginAlerts')}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.loginAlerts ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-md"
                animate={{ x: settings.loginAlerts ? 26 : 2, y: 2 }}
                transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              />
            </motion.button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Clock className="text-gray-600 dark:text-gray-400" size={20} />
              <div>
                <div className="font-medium text-gray-900 dark:text-white">Session Timeout</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Auto-logout after inactivity</div>
              </div>
            </div>
            <select
              value={settings.sessionTimeout}
              onChange={(e) => setSettings(prev => ({ ...prev, sessionTimeout: parseInt(e.target.value) }))}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
            >
              <option value={15}>15 minutes</option>
              <option value={30}>30 minutes</option>
              <option value={60}>1 hour</option>
              <option value={240}>4 hours</option>
              <option value={-1}>Never</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Active Sessions
        </h3>
        
        <div className="space-y-3">
          {sessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Smartphone className="text-gray-600 dark:text-gray-400" size={20} />
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {session.device}
                    {session.current && (
                      <span className="ml-2 px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {session.location} • {session.lastActive} • {session.ip}
                  </div>
                </div>
              </div>
              {!session.current && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-3 py-1 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  Revoke
                </motion.button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium shadow-lg"
        >
          Save Security Settings
        </motion.button>
      </div>
    </div>
  )
}

export default PrivacySecurity