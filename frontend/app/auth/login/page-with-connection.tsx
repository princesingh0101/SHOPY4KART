'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, RefreshCw, Crown, AlertCircle, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

// API Test Functions
const testAPIConnection = async (): Promise<{ status: string; data?: any; error?: string }> => {
  try {
    const response = await fetch('http://localhost:5000/health', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
    
    if (response.ok) {
      const data = await response.json()
      return { status: 'success', data }
    }
    return { status: 'error', error: `HTTP ${response.status}` }
  } catch (error: any) {
    return { status: 'error', error: error.message }
  }
}

interface LoginPageProps {}

const LoginPage: React.FC<LoginPageProps> = () => {
  // State management
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'success' | 'error'>('checking')
  const [debugMode] = useState(process.env.NODE_ENV === 'development')
  
  // Hooks
  const { login, isAuthenticated } = useAuth()
  const router = useRouter()

  // Connection check function
  const checkConnection = useCallback(async () => {
    setConnectionStatus('checking')
    try {
      const result = await testAPIConnection()
      setConnectionStatus(result.status as 'success' | 'error')
      
      if (result.status === 'success') {
        debugMode && console.log('✅ Connected to server:', result.data)
      } else {
        debugMode && console.error('❌ Connection failed:', result.error)
        toast.error('Cannot connect to server. Please start the backend.')
      }
    } catch (error) {
      console.error('Connection test error:', error)
      setConnectionStatus('error')
    }
  }, [debugMode])

  // Test API connection on mount
  useEffect(() => {
    checkConnection()
  }, [checkConnection])

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      toast.success('Already logged in! Redirecting...')
      router.push('/')
    }
  }, [isAuthenticated, router])

  // Handle input changes
  const handleInputChange = useCallback((field: 'email' | 'password', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }, [])

  // Fill admin credentials
  const fillAdminCredentials = useCallback(() => {
    setFormData({
      email: 'princemadhavdata1@gmail.com',
      password: 'Admin@123'
    })
    toast.success('Admin credentials filled! Click Sign In to continue.')
  }, [])

  // Validate form
  const validateForm = useCallback((): string | null => {
    const { email, password } = formData
    
    if (!email || !password) {
      return 'Please fill in all fields'
    }
    
    if (!email.includes('@') || !email.includes('.')) {
      return 'Please enter a valid email address'
    }
    
    if (password.length < 6) {
      return 'Password must be at least 6 characters long'
    }
    
    return null
  }, [formData])

  // Handle form submission
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate form
    const validationError = validateForm()
    if (validationError) {
      toast.error(validationError)
      return
    }

    // Check connection first
    if (connectionStatus !== 'success') {
      toast.error('No connection to server. Please check if backend is running.')
      await checkConnection()
      return
    }

    setLoading(true)
    
    try {
      const { email, password } = formData
      
      // Debug logging
      debugMode && console.log('🔐 Login attempt:', { email, timestamp: new Date().toISOString() })
      
      const success = await login(email, password)
      
      if (success) {
        toast.success('Login successful! Redirecting to dashboard...')
        // Small delay for UX
        setTimeout(() => {
          router.push('/')
        }, 1000)
      }
    } catch (error: any) {
      console.error('Login submission error:', error)
      toast.error('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [formData, validateForm, connectionStatus, checkConnection, debugMode, login, router])

  // Connection status component
  const ConnectionStatus = () => (
    <div className="mt-3 flex items-center justify-center space-x-2">
      <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${
        connectionStatus === 'success' ? 'bg-green-500' :
        connectionStatus === 'checking' ? 'bg-yellow-500 animate-pulse' :
        'bg-red-500'
      }`} />
      <span className={`text-xs transition-colors duration-300 ${
        connectionStatus === 'success' ? 'text-green-600 dark:text-green-400' :
        connectionStatus === 'checking' ? 'text-yellow-600 dark:text-yellow-400' :
        'text-red-600 dark:text-red-400'
      }`}>
        {connectionStatus === 'success' ? (
          <>
            <CheckCircle className="inline w-3 h-3 mr-1" />
            Server Connected
          </>
        ) : connectionStatus === 'checking' ? (
          <>
            <RefreshCw className="inline w-3 h-3 mr-1 animate-spin" />
            Checking Connection...
          </>
        ) : (
          <>
            <AlertCircle className="inline w-3 h-3 mr-1" />
            Server Offline
          </>
        )}
      </span>
      {connectionStatus !== 'success' && (
        <button
          onClick={checkConnection}
          disabled={connectionStatus === 'checking'}
          className="text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline disabled:opacity-50 transition-colors"
        >
          Retry
        </button>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full space-y-8"
      >
        {/* Header */}
        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl font-bold text-gray-900 dark:text-white"
          >
            Welcome Back
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-2 text-gray-600 dark:text-gray-400"
          >
            Sign in to your Shopy4Kart account
          </motion.p>
          
          {/* Connection Status */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <ConnectionStatus />
          </motion.div>
        </div>

        {/* Login Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border dark:border-gray-700"
        >
          <div className="space-y-4">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400 dark:text-gray-500" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors duration-200"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400 dark:text-gray-500" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors duration-200"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 h-5 w-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-between">
            <Link 
              href="/auth/forgot-password" 
              className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
            >
              Forgot your password?
            </Link>
            
            {/* Admin Login Shortcut */}
            <motion.button
              type="button"
              onClick={fillAdminCredentials}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-1 text-xs text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/30 px-2 py-1 rounded transition-colors"
              title="Fill admin credentials"
            >
              <Crown className="w-3 h-3" />
              <span>Admin Login</span>
            </motion.button>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={loading || connectionStatus !== 'success'}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </motion.button>

          {/* Register Link */}
          <div className="text-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{' '}
              <Link 
                href="/auth/register" 
                className="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
              >
                Sign up here
              </Link>
            </span>
          </div>
        </motion.form>

        {/* Debug Info */}
        {debugMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.3 }}
            className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs text-gray-600 dark:text-gray-400"
          >
            <div className="font-medium mb-1">Debug Info:</div>
            <div>API URL: {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}</div>
            <div>Connection: {connectionStatus}</div>
            <div>Environment: {process.env.NODE_ENV}</div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

export default LoginPage