'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const AuthContext = createContext()

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

// Simple axios instance without complex interceptors
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  }
})

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [initialized, setInitialized] = useState(false)

  // Token management functions
  const getToken = () => localStorage.getItem('auth_token')
  const getRefreshToken = () => localStorage.getItem('refresh_token')
  const getUserData = () => {
    const userData = localStorage.getItem('user_data')
    return userData ? JSON.parse(userData) : null
  }

  const setAuthData = (accessToken, refreshToken = null, userData) => {
    localStorage.setItem('auth_token', accessToken)
    if (refreshToken) {
      localStorage.setItem('refresh_token', refreshToken)
    }
    localStorage.setItem('user_data', JSON.stringify(userData))
    setUser(userData)
  }

  const clearAuthData = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user_data')
    setUser(null)
  }

  // Simple axios request with token
  const makeAuthenticatedRequest = async (config) => {
    const token = getToken()
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`
      }
    }
    return api(config)
  }

  // Initialize auth state (very simple)
  useEffect(() => {
    const initializeAuth = () => {
      try {
        setLoading(true)
        const token = getToken()
        const userData = getUserData()
        
        if (token && userData) {
          setUser(userData)
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
        clearAuthData()
      } finally {
        setLoading(false)
        setInitialized(true)
      }
    }

    initializeAuth()
  }, [])

  const login = async (email, password) => {
    try {
      setLoading(true)
      clearAuthData() // Clear any existing auth data
      
      // Validate inputs
      if (!email || !password) {
        throw new Error('Email and password are required')
      }

      if (!email.includes('@')) {
        throw new Error('Please enter a valid email address')
      }

      const response = await api.post('/auth/login', {
        email: email.trim().toLowerCase(),
        password: password
      })

      if (response.data && response.data.success) {
        const { access_token, refresh_token, user: userData } = response.data
        
        if (!access_token || !userData) {
          throw new Error('Invalid response from server')
        }

        setAuthData(access_token, refresh_token, userData)
        toast.success(`Welcome back, ${userData.username || 'User'}!`)
        return true
      } else {
        throw new Error(response.data?.error || 'Invalid credentials')
      }
      
    } catch (error) {
      let message = 'Login failed'
      
      if (error.response?.status === 401) {
        message = 'Invalid email or password'
      } else if (error.response?.status === 500) {
        message = 'Server error. Please try again later.'
      } else if (error.response?.data?.error) {
        message = error.response.data.error
      } else if (error.message && !error.message.includes('fetch')) {
        message = error.message
      } else {
        message = 'Cannot connect to server. Please ensure backend is running on port 5000.'
      }
      
      toast.error(message)
      clearAuthData()
      return false
    } finally {
      setLoading(false)
    }
  }

  const register = async (username, email, password, additionalData = {}) => {
    try {
      setLoading(true)
      clearAuthData() // Clear any existing auth data
      
      // Validate inputs
      if (!username || !email || !password) {
        throw new Error('Username, email and password are required')
      }

      if (!email.includes('@')) {
        throw new Error('Please enter a valid email address')
      }

      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long')
      }
      
      const response = await api.post('/auth/register', {
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password: password,
        ...additionalData
      })

      if (response.data && response.data.success) {
        const { access_token, refresh_token, user: userData } = response.data
        
        if (!access_token || !userData) {
          throw new Error('Invalid response from server')
        }

        setAuthData(access_token, refresh_token, userData)
        toast.success(`Welcome to Shopy4Kart, ${userData.username || 'User'}!`)
        return true
      } else {
        throw new Error(response.data?.error || 'Registration failed')
      }
      
    } catch (error) {
      let message = 'Registration failed'
      
      if (error.response?.status === 409) {
        message = error.response.data?.error || 'Email or username already exists'
      } else if (error.response?.status === 400) {
        message = error.response.data?.error || 'Invalid input data'
      } else if (error.response?.status === 500) {
        message = 'Server error. Please try again later.'
      } else if (error.response?.data?.error) {
        message = error.response.data.error
      } else if (error.message && !error.message.includes('fetch')) {
        message = error.message
      } else {
        message = 'Cannot connect to server. Please ensure backend is running on port 5000.'
      }
      
      toast.error(message)
      clearAuthData()
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      setLoading(true)
      
      // Call logout API to invalidate token on server (optional)
      try {
        const token = getToken()
        if (token) {
          await api.post('/auth/logout', {}, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          })
        }
      } catch (error) {
        // Continue with local logout even if API fails
        console.log('Logout API call failed, but continuing with local logout')
      }
      
      clearAuthData()
      toast.success('Logged out successfully')
      
      // Redirect to login page
      window.location.href = '/auth/login'
      
    } catch (error) {
      console.error('Logout error:', error)
      // Force clear even if there's an error
      clearAuthData()
      toast.error('Logout completed')
    } finally {
      setLoading(false)
    }
  }

  // Validate current session (simple version)
  const validateSession = async () => {
    try {
      const token = getToken()
      if (!token) return false

      const response = await makeAuthenticatedRequest({
        method: 'get',
        url: '/auth/me'
      })
      
      if (response.data.success) {
        setUser(response.data.user)
        localStorage.setItem('user_data', JSON.stringify(response.data.user))
        return true
      }
      return false
    } catch (error) {
      console.log('Session validation failed:', error.message)
      return false
    }
  }

  // Force refresh user data
  const refreshUserData = async () => {
    try {
      const response = await makeAuthenticatedRequest({
        method: 'get',
        url: '/auth/me'
      })
      
      if (response.data.success) {
        setUser(response.data.user)
        localStorage.setItem('user_data', JSON.stringify(response.data.user))
        return true
      }
      return false
    } catch (error) {
      console.error('Failed to refresh user data:', error)
      return false
    }
  }

  const value = {
    user,
    loading,
    initialized,
    login,
    register,
    logout,
    validateSession,
    refreshUserData,
    isAuthenticated: !!user,
    api: makeAuthenticatedRequest // Export the authenticated request function
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export default AuthContext